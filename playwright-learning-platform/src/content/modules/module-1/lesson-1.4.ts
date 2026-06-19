import type { Lesson } from '../../../renderer/types';

export const lesson1_4: Lesson = {
  id: '1.4',
  moduleId: 1,
  title: 'Konfiguracja playwright.config.ts - Deep Dive',
  duration: '120 min',
  description: 'Opanuj każdą opcję konfiguracji Playwright - od timeoutów po zaawansowane projekty i reportery',
  order: 4,
  difficulty: 'beginner',
  tags: ['konfiguracja', 'timeout', 'projects', 'reporter', 'performance', 'security'],
  content: {
    objective: `Po ukończeniu tej lekcji będziesz umiał:
- Skonfigurować globalne opcje testów
- Zarządzać timeoutami dla różnych scenariuszy
- Tworzyć multi-project configuration (desktop + mobile)
- Konfigurować reportery (HTML, JSON, JUnit)
- Optymalizować wydajność (workers, sharding)
- Tworzyć environment-specific configs`,

    theory: `# 1.4: Konfiguracja playwright.config.ts - Deep Dive

## Globalne opcje konfiguracji

\`\`\`typescript
import { defineConfig } from '@playwright/test';

export default defineConfig({
  // 📁 Ścieżki
  testDir: './tests',
  testMatch: '**/*.spec.ts',
  testIgnore: '**/ignore/**',
  
  // ⏱️ Timeouty
  timeout: 30000,           // timeout na cały test (30s)
  
  // 🚫 CI Safety
  forbidOnly: !!process.env.CI,
  
  // 🔁 Retry
  retries: process.env.CI ? 2 : 0,
  
  // ⚡ Parallel
  workers: process.env.CI ? 4 : undefined,
  fullyParallel: true,
  
  // 📊 Raporty
  reporter: [
    ['html', { outputFolder: 'playwright-report' }],
    ['json', { outputFile: 'test-results.json' }],
  ],
  
  // 🔧 Global setup/teardown
  globalSetup: './config/global-setup.ts',
  globalTeardown: './config/global-teardown.ts',
});
\`\`\`

## Timeouty - hierarchia

\`\`\`
Global timeout (config)
  └── Test timeout (per test)
       ├── Action timeout (click, fill...)
       ├── Navigation timeout (goto...)
       └── Expect timeout (assertions)
\`\`\`

\`\`\`typescript
export default defineConfig({
  timeout: 60000,          // 60s na cały test
  expect: {
    timeout: 10000,        // 10s na każdą asercję
  },
  use: {
    actionTimeout: 15000,  // 15s na każdą akcję
    navigationTimeout: 30000, // 30s na page.goto()
  },
});
\`\`\`

## Projects - desktop + mobile

\`\`\`typescript
export default defineConfig({
  projects: [
    // Desktop
    {
      name: 'chromium',
      use: {
        browserName: 'chromium',
        viewport: { width: 1920, height: 1080 },
      },
    },
    {
      name: 'firefox',
      use: {
        browserName: 'firefox',
        viewport: { width: 1920, height: 1080 },
      },
    },
    {
      name: 'webkit',
      use: {
        browserName: 'webkit',
        viewport: { width: 1920, height: 1080 },
      },
    },
    // Mobile
    {
      name: 'mobile-chrome',
      use: {
        browserName: 'chromium',
        ...devices['Pixel 7'],
        isMobile: true,
        hasTouch: true,
      },
    },
    {
      name: 'mobile-safari',
      use: {
        browserName: 'webkit',
        ...devices['iPhone 14'],
        isMobile: true,
      },
    },
    // API testing
    {
      name: 'api',
      use: {
        baseURL: 'https://api.example.com',
      },
      testDir: './tests/api',
    },
  ],
});
\`\`\`

## Reportery

| Reporter | Opis | Użycie |
|----------|------|--------|
| HTML | Interaktywny raport w przeglądarce | Deweloperski |
| JSON | Dane maszynowe | Integracje, dashboardy |
| JUnit | Format XML | CI/CD (Jenkins, GitLab) |
| GitHub | Adnotacje w PR | GitHub Actions |
| List | Czytelny output konsoli | Szybki podgląd |
| Dot | Minimalistyczny (kropki) | Duże suite-y |
| Blob | Dane do łączenia shardów | Sharding |

\`\`\`typescript
reporter: [
  ['html', { outputFolder: 'playwright-report' }],
  ['json', { outputFile: 'results.json' }],
  ['junit', { outputFile: 'junit.xml' }],
  ['github'],
  ['list'],
],
\`\`\`

## Web Server

\`\`\`typescript
webServer: {
  command: 'npm run start',
  url: 'http://localhost:3000',
  timeout: 120000,
  reuseExistingServer: !process.env.CI,
  stdout: 'pipe',
  stderr: 'pipe',
},
\`\`\`

## Performance tuning

| Opcja | Małe suite (< 100) | Średnie (100-500) | Duże (> 500) |
|-------|-------------------|-------------------|--------------|
| workers | auto | 4-8 | 8+ / sharding |
| fullyParallel | true | true | true |
| retries | 1 | 1-2 | 2-3 (tylko CI) |
| trace | on | retain-on-failure | off (tylko failures) |
| video | off | retain-on-failure | off |

### Sharding (dla bardzo dużych suite)
\`\`\`bash
# Podziel testy na 4 shardy
npx playwright test --shard=1/4
npx playwright test --shard=2/4
npx playwright test --shard=3/4
npx playwright test --shard=4/4

# Połącz raporty
npx playwright merge-reports --reporter=html ./blob-reports
\`\`\`

## Konfiguracja dla środowisk

\`\`\`typescript
// playwright.config.dev.ts
import baseConfig from './playwright.config';

export default defineConfig({
  ...baseConfig,
  use: {
    ...baseConfig.use,
    baseURL: 'http://localhost:3000',
    headless: false,
    trace: 'on',
  },
});

// playwright.config.ci.ts
export default defineConfig({
  ...baseConfig,
  retries: 2,
  workers: 4,
  forbidOnly: true,
  use: {
    ...baseConfig.use,
    baseURL: process.env.CI_BASE_URL,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
});
\`\`\`

## Rozdział podręcznikowy

### Wprowadzenie

Zagadnienie **Konfiguracja playwright.config.ts - Deep Dive** należy rozumieć nie jako pojedynczą technikę, lecz jako fragment większego systemu jakości. W profesjonalnym projekcie tester full stack porusza się pomiędzy wymaganiami biznesowymi, kodem aplikacji, interfejsem użytkownika, API, bazą danych, środowiskiem uruchomieniowym i procesem dostarczania. Ta lekcja mieści się w obszarze **podstaw automatyzacji Playwright**, a więc koncentruje się na fundamentach narzędzia, jego architekturze oraz świadomym przygotowaniu środowiska pracy.

Zakres lekcji można streścić następująco: Opanuj każdą opcję konfiguracji Playwright - od timeoutów po zaawansowane projekty i reportery.

### Definicja i podstawy teoretyczne

W sensie inżynierskim omawiane zagadnienie jest sposobem ograniczania niepewności. Test nie jest jedynie skryptem, który „klika” albo „wysyła żądanie”; jest sformalizowaną hipotezą o zachowaniu systemu. Gdy hipoteza zostaje spełniona, zyskujemy uzasadnione zaufanie. Gdy zostaje obalona, otrzymujemy sygnał diagnostyczny, który powinien prowadzić do przyczyny problemu.

Dlatego każde rozwiązanie testowe powinno zawierać trzy warstwy:

1. **Warstwę intencji** – jasno sformułowane ryzyko lub wymaganie, które chcemy sprawdzić.
2. **Warstwę wykonania** – kod, dane i środowisko potrzebne do przeprowadzenia sprawdzenia.
3. **Warstwę obserwacji** – asercje, logi, raporty, zrzuty ekranu, ślady wykonania i metryki pozwalające zrozumieć wynik.

Dopiero połączenie tych trzech warstw tworzy test wartościowy. Sam kod bez intencji jest trudny w utrzymaniu; sama intencja bez obserwowalności nie pomaga w diagnozie; obserwowalność bez poprawnego scenariusza generuje szum.

### Stopniowanie złożoności

Na początku wystarcza proste sprawdzenie szczęśliwej ścieżki. Następnie należy dodać przypadki brzegowe, scenariusze negatywne i kontrolę zachowania w warunkach niepełnej dostępności zależności. W dojrzałym projekcie dochodzi jeszcze wymiar utrzymaniowy: koszt uruchomienia, stabilność w CI, czytelność raportu i zgodność z przyjętą strategią testów.

Dobry tester nie pyta wyłącznie: „czy potrafię to zautomatyzować?”. Pyta raczej: „na którym poziomie testu uzyskam najwięcej informacji przy najmniejszym koszcie utrzymania?”. Czasem odpowiedzią będzie test jednostkowy, czasem kontraktowy, czasem eksploracja manualna, a czasem pełny scenariusz end-to-end.

### Praktyczny przykład

Poniższy przykład pokazuje styl, do którego warto dążyć: nazwy opisują intencję, kroki porządkują narrację, a asercje weryfikują rezultat istotny z punktu widzenia użytkownika lub kontraktu systemu.

\`\`\`typescript
import { test, expect } from '@playwright/test';

test('Konfiguracja playwright.config.ts - Deep Dive: scenariusz opisany językiem domeny', async ({ page }, testInfo) => {
  await test.step('Przygotowanie danych i kontekstu', async () => {
    testInfo.annotations.push({ type: 'risk', description: 'opis ryzyka biznesowego' });
  });

  await test.step('Wykonanie działania użytkownika', async () => {
    await page.goto('/');
  });

  await test.step('Weryfikacja rezultatu', async () => {
    await expect(page.getByRole('main')).toBeVisible();
  });
});
\`\`\`

Zwróć uwagę, że przykład nie próbuje ukryć znaczenia testu w przypadkowych helperach. Najpierw widzimy cel, potem działanie, a na końcu kryterium oceny. Taka struktura ułatwia code review i pozwala nowej osobie w zespole zrozumieć sens testu bez długiego śledzenia implementacji.

### Studium przypadku

Wyobraź sobie zespół rozwijający platformę sprzedażową. Po wdrożeniu nowej wersji aplikacji klienci zgłaszają, że część zamówień znika z widoku historii, choć płatność została pobrana. Zespół ma test end-to-end sprawdzający złożenie zamówienia, ale test kończy się na komunikacie „Dziękujemy za zakup”. Nie weryfikuje zapisu w bazie, zdarzenia wysłanego do kolejki ani spójności odpowiedzi API.

W takiej sytuacji test daje fałszywe poczucie bezpieczeństwa. Profesjonalne podejście polegałoby na rozbiciu ryzyka na kilka warstw: kontrakt API, integralność danych, zdarzenie domenowe, widoczność w interfejsie i obserwowalność przepływu. Dzięki temu awaria nie jest tajemniczym „flakiem”, lecz konkretną niezgodnością na jednym z poziomów systemu.

### Najlepsze praktyki

- Formułuj nazwy testów językiem domeny, nie językiem implementacji.
- Zaczynaj od ryzyka, a dopiero potem wybieraj narzędzie.
- Utrzymuj testy niezależne od kolejności wykonania i współdzielonego stanu.
- Zastępuj stałe opóźnienia oczekiwaniem na znaczący stan systemu.
- Dodawaj diagnostykę proporcjonalną do kosztu awarii: trace, logi, identyfikatory korelacyjne, załączniki i metryki.
- Uzgadniaj konwencje w zespole: nazewnictwo, strukturę katalogów, sposób przygotowania danych i kryteria review.

### Typowe pułapki

Najczęstszą pułapką jest utożsamienie automatyzacji z jakością. Automatyczny test może być szybki, elegancki i całkowicie bezużyteczny, jeżeli sprawdza niewłaściwe ryzyko. Drugą pułapką jest nadmierna abstrakcja: helpery i obiekty stron powinny upraszczać lekturę, a nie tworzyć labirynt zależności. Trzecią jest brak obserwowalności — test, który tylko informuje, że „coś nie działa”, nie jest narzędziem inżynierskim, lecz alarmem bez mapy.

### Powiązania z innymi zagadnieniami

Ten temat łączy się bezpośrednio z projektowaniem przypadków testowych, zarządzaniem danymi, architekturą frameworka, CI/CD oraz diagnostyką. W zależności od kontekstu może wymagać znajomości TypeScriptu, HTTP, SQL, kontenerów, kontraktów API albo narzędzi obserwowalności. Full stack tester nie musi być ekspertem od wszystkiego naraz, ale powinien rozumieć, gdzie przebiega granica odpowiedzialności każdego poziomu systemu.

### Podsumowanie

Kluczowa myśl tej lekcji jest prosta: wartościowy test to kontrolowany eksperyment. Ma cel, warunki, działanie, obserwację i wniosek. Jeżeli którykolwiek z tych elementów jest niejasny, test będzie trudny w utrzymaniu i mało pomocny przy awarii.

### Pytania kontrolne

1. Jakie ryzyko biznesowe lub techniczne jest najważniejsze w tym zagadnieniu?
2. Czy wybrany poziom testu jest najtańszym poziomem, który daje wiarygodną informację?
3. Jakie dane testowe są potrzebne i jak zostaną posprzątane?
4. Co zobaczy osoba analizująca awarię w CI?
5. Jak ten temat łączy się z API, bazą danych, infrastrukturą albo obserwowalnością?
`,

    codeExamples: [
      `// Kompletna konfiguracja produkcyjna
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 4 : undefined,
  timeout: 60000,
  
  reporter: [
    ['html', { outputFolder: 'playwright-report' }],
    ['json', { outputFile: 'test-results.json' }],
    ['junit', { outputFile: 'junit.xml' }],
  ],
  
  expect: {
    timeout: 15000,
  },
  
  use: {
    baseURL: process.env.BASE_URL || 'http://localhost:3000',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    actionTimeout: 15000,
    navigationTimeout: 30000,
    locale: 'pl-PL',
    timezoneId: 'Europe/Warsaw',
    colorScheme: 'light',
  },
  
  projects: [
    {
      name: 'chromium-desktop',
      use: {
        browserName: 'chromium',
        viewport: { width: 1920, height: 1080 },
        launchOptions: {
          args: ['--disable-dev-shm-usage'],
        },
      },
    },
    {
      name: 'firefox-desktop',
      use: {
        browserName: 'firefox',
        viewport: { width: 1920, height: 1080 },
      },
    },
    {
      name: 'webkit-desktop',
      use: {
        browserName: 'webkit',
        viewport: { width: 1920, height: 1080 },
      },
    },
    {
      name: 'mobile-pixel',
      use: {
        ...devices['Pixel 7'],
        browserName: 'chromium',
      },
    },
    {
      name: 'mobile-iphone',
      use: {
        ...devices['iPhone 14'],
        browserName: 'webkit',
      },
    },
    {
      name: 'api',
      testDir: './tests/api',
      use: {
        baseURL: 'https://api.example.com/v1',
      },
    },
  ],
  
  webServer: {
    command: 'npm run dev',
    url: 'http://localhost:3000',
    timeout: 120000,
    reuseExistingServer: !process.env.CI,
  },
});`,
      `// Global setup przykład
// config/global-setup.ts
import { chromium, FullConfig } from '@playwright/test';

async function globalSetup(config: FullConfig) {
  const baseURL = config.projects[0].use.baseURL;
  const browser = await chromium.launch();
  const context = await browser.newContext();
  const page = await context.newPage();
  
  // Zaloguj się raz przed wszystkimi testami
  await page.goto(\`\${baseURL}/login\`);
  await page.fill('[data-testid="email"]', process.env.TEST_USER!);
  await page.fill('[data-testid="password"]', process.env.TEST_PASS!);
  await page.click('[data-testid="login-button"]');
  await page.waitForURL('**/dashboard');
  
  // Zapisz stan autentykacji
  await context.storageState({ path: 'auth/storage-state.json' });
  
  await browser.close();
}

export default globalSetup;`,
    ],

    exercises: [
      {
        id: 'ex-1.4-1',
        title: 'Stwórz kompletną konfigurację z 5 projektami',
        description: 'Skonfiguruj projekty dla Chromium, Firefox, WebKit, Mobile Chrome i Mobile Safari.',
      },
      {
        id: 'ex-1.4-2',
        title: 'Skonfiguruj 4 środowiska (dev, staging, prod, ci)',
        description: 'Stwórz osobne pliki konfiguracyjne dla każdego środowiska, rozszerzając bazową konfigurację.',
      },
      {
        id: 'ex-1.4-3',
        title: 'Skonfiguruj 3 reportery jednocześnie',
        description: 'Ustaw HTML reporter, JSON reporter i JUnit reporter w jednej konfiguracji.',
      },
      {
        id: 'ex-1.4-4',
        title: 'Zoptymalizuj konfigurację dla 500+ testów',
        description: 'Skonfiguruj workers, sharding i retry strategy dla dużego test suite.',
        startingCode: `// Optymalizacja dla dużego projektu
export default defineConfig({
  workers: ?, // TODO: jaka wartość?
  retries: ?, // TODO: ile retry?
  fullyParallel: ?, // TODO: true/false?
  // Dodaj sharding configuration
});`,
      },
      {
        id: 'ex-1.4-5',
        title: 'Skonfiguruj webServer dla lokalnego developmentu',
        description: 'Dodaj konfigurację webServer która uruchomi Twoją aplikację przed testami.',
      },
    ],

    quiz: [
      {
        id: 'q1.4-1',
        question: 'Jaka jest różnica między \`timeout\` a \`actionTimeout\`?',
        options: [
          'Nie ma różnicy',
          '\`timeout\` to limit na cały test, \`actionTimeout\` to limit na pojedyncze akcje (click, fill, etc.)',
          '\`actionTimeout\` jest dłuższy',
          '\`timeout\` dotyczy tylko nawigacji',
        ],
        correctAnswer: 1,
      },
      {
        id: 'q1.4-2',
        question: 'Co robi opcja \`fullyParallel\`?',
        options: [
          'Wyłącza równoległość',
          'Uruchamia wszystkie testy równolegle (nawet wewnątrz jednego pliku)',
          'Uruchamia tylko jeden test na raz',
          'Nie ma takiej opcji',
        ],
        correctAnswer: 1,
      },
      {
        id: 'q1.4-3',
        question: 'Po co jest \`forbidOnly\`?',
        options: [
          'Zabrania używania \`test.only()\` w CI - zapobiega przypadkowemu pominięciu testów',
          'Zabrania pisania testów',
          'Wymusza tryb headless',
          'Blokuje dostęp do internetu',
        ],
        correctAnswer: 0,
      },
      {
        id: 'q1.4-4',
        question: 'Co to jest sharding?',
        options: [
          'Typ raportowania',
          'Dzielenie testów na części uruchamiane na osobnych maszynach/węzłach CI, co przyspiesza wykonanie dużych suite',
          'Sposób na zapisywanie wyników',
          'Metoda debugowania testów',
        ],
        correctAnswer: 1,
      },
      {
        id: 'q1.4-5',
        question: 'Czym różni się \`trace: "on"\` od \`trace: "retain-on-failure"\`?',
        options: [
          'Nie ma różnicy',
          '"on" nagrywa trace dla każdego testu, "retain-on-failure" tylko dla testów które nie przejdą',
          '"retain-on-failure" jest szybsze',
          '"on" nie działa w CI',
        ],
        correctAnswer: 1,
      },
      {
        id: 'q1.4-6',
        question: 'Do czego służy \`storageState\`?',
        options: [
          'Do zapisywania konfiguracji',
          'Do zapisywania i odtwarzania stanu cookies i localStorage - przydatne do pomijania logowania w testach',
          'Do przechowywania zrzutów ekranu',
          'Do zapisywania logów błędów',
        ],
        correctAnswer: 1,
      },
      {
        id: 'q1.4-7',
        question: 'Co to jest \`globalSetup\` i \`globalTeardown\`?',
        options: [
          'To to samo co beforeEach/afterEach',
          'globalSetup uruchamia się raz przed wszystkimi testami (np. do zalogowania), globalTeardown raz po wszystkich testach (cleanup)',
          'Funkcje do konfiguracji przeglądarki',
          'Nie ma takich opcji w Playwright',
        ],
        correctAnswer: 1,
      },
      {
        id: 'q1.4-8',
        question: 'Jak skonfigurować proxy w Playwright?',
        options: [
          'Nie da się',
          'Przez opcję \`proxy\` w konfiguracji launch lub context (np. \`{ server: "http://proxy:8080" }\`)',
          'Przez zmienne środowiskowe',
          'Przez plik .npmrc',
        ],
        correctAnswer: 1,
      },
      {
        id: 'q1.4-9',
        question: 'Kiedy warto użyć \`headless: false\`?',
        options: [
          'Zawsze',
          'Podczas debugowania lokalnego, pisania nowych testów lub używania codegen',
          'W CI/CD dla lepszej wydajności',
          'Nigdy',
        ],
        correctAnswer: 1,
      },
      {
        id: 'q1.4-10',
        question: 'Jak skonfigurować różne viewporty dla responsive testing?',
        options: [
          'Trzeba pisać osobne testy dla każdego viewportu',
          'Przez konfigurację \`projects\` z różnymi \`viewport\` lub używając \`devices\` (np. \`devices["iPhone 14"]\`)',
          'Nie da się - Playwright nie wspiera responsive testing',
          'Przez zmianę rozmiaru okna w trakcie testu',
        ],
        correctAnswer: 1,
      },
    ],

    references: [
      {
        title: 'Playwright Configuration Reference',
        url: 'https://playwright.dev/docs/api/class-testconfig',
        description: 'Pełna dokumentacja wszystkich opcji konfiguracyjnych',
      },
      {
        title: 'Playwright Test Projects',
        url: 'https://playwright.dev/docs/test-projects',
        description: 'Przewodnik po konfiguracji projektów',
      },
      {
        title: 'Playwright Reporters',
        url: 'https://playwright.dev/docs/test-reporters',
        description: 'Dokumentacja reporterów',
      },
    ],

    tipsAndTricks: [
      '💡 W development używaj \`trace: "on"\` - zawsze możesz wrócić i zobaczyć co się stało.',
      '💡 \`storageState\` to ogromna oszczędność czasu - zaloguj się raz w globalSetup i używaj w każdym teście.',
      '💡 Używaj \`reuseExistingServer: !process.env.CI\` by przyspieszyć lokalne testy.',
      '💡 \`forbidOnly: !!process.env.CI\` chroni przed przypadkowym wypuszczeniem testów z \`.only\` na produkcję.',
      '💡 Dla API testing stwórz osobny project - możesz mieć inne timeouty i retry.',
      '🔧 Sharding jest niezbędny przy 500+ testach - bez niego testy mogą trwać godzinami.',
    ],

    commonMistakes: [
      {
        mistake: 'Zbyt krótkie timeouty w CI/CD',
        solution: 'W CI środowisko może być wolniejsze (mniej CPU/RAM, współdzielenie zasobów). Zwiększ timeouty o 50-100% vs lokalne.',
        codeExample: `// ❌ Złe - timeouty z developmentu
timeout: 15000,

// ✅ Dobre - timeouty dla CI
timeout: process.env.CI ? 60000 : 15000,`,
      },
      {
        mistake: '\`fullyParallel: true\` bez izolacji testów',
        solution: 'Jeśli używasz fullyParallel, testy NIE powinny dzielić stanu (zapis do tych samych plików, modyfikacja tych samych danych).',
      },
      {
        mistake: 'Zapominanie o \`forbidOnly\` w CI/CD',
        solution: 'Dodaj \`forbidOnly: !!process.env.CI\` - bez tego \`.only\` może niepostrzeżenie wejść na produkcję.',
      },
    ],
  },
};