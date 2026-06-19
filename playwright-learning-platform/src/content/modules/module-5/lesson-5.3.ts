import type { Lesson } from '../../../renderer/types';
export const lesson5_3: Lesson = {
  id: '5.3', moduleId: 5, title: 'Test Configuration Advanced', duration: '90 min',
  description: 'Opanuj zaawansowaną konfigurację: multi-environment, projekty, globalSetup, sharding, CI/CD',
  order: 3, difficulty: 'intermediate',
  tags: ['configuration', 'projects', 'multi-env', 'globalSetup', 'sharding', 'CI/CD', 'reporters'],
  content: {
    objective: `Po ukończeniu tej lekcji będziesz umiał:
- Tworzyć konfigurację dla wielu środowisk (dev, staging, prod, CI)
- Rozszerzać bazową konfigurację (config composition)
- Używać globalSetup/globalTeardown
- Konfigurować reportery, sharding i web server`,
    theory: `# 5.3: Test Configuration Advanced

## Multi-environment config

\`\`\`typescript
// playwright.config.base.ts – BAZOWA
import { defineConfig } from '@playwright/test';
export default defineConfig({
  testDir: './tests',
  timeout: 30000,
  expect: { timeout: 5000 },
  use: { trace: 'retain-on-failure', screenshot: 'only-on-failure' },
});

// playwright.config.dev.ts – DEVELOPMENT
import baseConfig from './playwright.config.base';
export default defineConfig({
  ...baseConfig,
  use: { ...baseConfig.use, baseURL: 'http://localhost:3000', headless: false },
  retries: 0,
});

// playwright.config.ci.ts – CI/CD
import baseConfig from './playwright.config.base';
export default defineConfig({
  ...baseConfig,
  use: { ...baseConfig.use, baseURL: process.env.CI_BASE_URL },
  retries: 2, workers: 4, forbidOnly: true,
  reporter: [['html'], ['github'], ['junit', { outputFile: 'junit.xml' }]],
});
\`\`\`

## Dynamiczna konfiguracja

\`\`\`typescript
const isCI = !!process.env.CI;
const isProd = process.env.ENV === 'production';

export default defineConfig({
  retries: isCI ? 2 : 0,
  workers: isCI ? 4 : undefined,
  forbidOnly: isCI,
  use: {
    baseURL: isProd ? 'https://app.com' : 'http://localhost:3000',
    headless: isCI,
    trace: isCI ? 'retain-on-failure' : 'on',
  },
});
\`\`\`

## Global setup / teardown

\`\`\`typescript
// playwright.config.ts
export default defineConfig({
  globalSetup: './config/global-setup.ts',
  globalTeardown: './config/global-teardown.ts',
});

// config/global-setup.ts
import { chromium, FullConfig } from '@playwright/test';
async function globalSetup(config: FullConfig) {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto(process.env.BASE_URL + '/login');
  await page.fill('#email', process.env.ADMIN_EMAIL!);
  await page.fill('#password', process.env.ADMIN_PASS!);
  await page.click('button[type="submit"]');
  await page.context().storageState({ path: 'auth/admin.json' });
  await browser.close();
}
export default globalSetup;
\`\`\`

## Web server configuration

\`\`\`typescript
export default defineConfig({
  webServer: {
    command: 'npm run dev',
    url: 'http://localhost:3000',
    timeout: 120000,
    reuseExistingServer: !process.env.CI,
    stdout: 'pipe',
    stderr: 'pipe',
    env: { NODE_ENV: 'test' },
  },
  // Wiele serwerów
  webServer: [
    { command: 'npm run api', url: 'http://localhost:4000/health', timeout: 30000 },
    { command: 'npm run frontend', url: 'http://localhost:3000', timeout: 120000 },
  ],
});
\`\`\`

## Reportery – konfiguracja

\`\`\`typescript
reporter: [
  ['html', { outputFolder: 'playwright-report' }],
  ['json', { outputFile: 'test-results.json' }],
  ['junit', { outputFile: 'junit.xml' }],
  ['github'],                        // adnotacje w PR
  ['line'],                          // jeden wiersz na test
  ['list', { printSteps: true }],    // lista z krokami
],
\`\`\`

## Sharding w CI

\`\`\`yaml
# GitHub Actions – matrix strategy
jobs:
  test:
    strategy:
      matrix:
        shard: [1, 2, 3, 4]
    steps:
      - run: npx playwright test --shard=\${{ matrix.shard }}/\${{ strategy.job-total }}
      - uses: actions/upload-artifact@v4
        with: { name: blob-report-\${{ matrix.shard }}, path: blob-report }
  merge:
    needs: [test]
    steps:
      - uses: actions/download-artifact@v4
      - run: npx playwright merge-reports --reporter=html ./blob-reports
\`\`\`

## Metadata i annotations

\`\`\`typescript
export default defineConfig({
  metadata: { version: '1.0', environment: 'staging' },
  projects: [
    { name: 'chromium', metadata: { browser: 'chromium', platform: 'desktop' } },
    { name: 'mobile', metadata: { browser: 'chromium', platform: 'mobile' } },
  ],
});
\`\`\`

## Config validation

\`\`\`typescript
export default defineConfig({
  forbidOnly: !!process.env.CI,
  // W CI – tylko chromium, szybciej
  projects: process.env.CI
    ? [{ name: 'chromium', use: { browserName: 'chromium' } }]
    : [
        { name: 'chromium', use: { browserName: 'chromium' } },
        { name: 'firefox', use: { browserName: 'firefox' } },
        { name: 'webkit', use: { browserName: 'webkit' } },
      ],
});
\`\`\`

## Rozdział podręcznikowy

### Wprowadzenie

Zagadnienie **Test Configuration Advanced** należy rozumieć nie jako pojedynczą technikę, lecz jako fragment większego systemu jakości. W profesjonalnym projekcie tester full stack porusza się pomiędzy wymaganiami biznesowymi, kodem aplikacji, interfejsem użytkownika, API, bazą danych, środowiskiem uruchomieniowym i procesem dostarczania. Ta lekcja mieści się w obszarze **automatyzacji interfejsu użytkownika i API**, a więc koncentruje się na projektowaniu wiarygodnych testów na styku przeglądarki, sieci i aplikacji.

Zakres lekcji można streścić następująco: Opanuj zaawansowaną konfigurację: multi-environment, projekty, globalSetup, sharding, CI/CD.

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

test('Test Configuration Advanced: scenariusz opisany językiem domeny', async ({ page }, testInfo) => {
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
const isCI = !!process.env.CI;
export default defineConfig({
  testDir: './tests',
  forbidOnly: isCI, fullyParallel: true,
  retries: isCI ? 2 : 0, workers: isCI ? 4 : undefined,
  timeout: 60000, expect: { timeout: 15000 },
  reporter: [['html'], ['github'], ['json', { outputFile: 'results.json' }]],
  use: { baseURL: process.env.BASE_URL, trace: 'retain-on-failure', screenshot: 'only-on-failure' },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
  webServer: { command: 'npm start', url: 'http://localhost:3000', timeout: 120000, reuseExistingServer: !isCI },
});`,
    ],
    exercises: [
      { id: 'ex-5.3-1', title: 'Base config + extend', description: 'Stwórz bazową konfigurację i rozszerz ją dla dev/staging/CI.' },
      { id: 'ex-5.3-2', title: 'Dynamiczna konfiguracja', description: 'Użyj process.env do warunkowej konfiguracji (CI vs local).' },
      { id: 'ex-5.3-3', title: 'Global setup z logowaniem', description: 'Stwórz global-setup.ts który loguje admina i zapisuje storageState.' },
      { id: 'ex-5.3-4', title: 'Web server config', description: 'Skonfiguruj automatyczne uruchamianie aplikacji przed testami.' },
      { id: 'ex-5.3-5', title: 'Multi-reporter', description: 'Skonfiguruj HTML + JSON + JUnit reportery jednocześnie.' },
      { id: 'ex-5.3-6', title: 'Sharding setup', description: 'Skonfiguruj testy do uruchamiania w 4 shardach.' },
    ],
    quiz: [
      { id: 'q5.3-1', question: 'Jaka jest configuration hierarchy?', options: ['Brak', 'Global → Project → Test (override w dół)', 'Tylko global', 'Tylko per test'], correctAnswer: 1 },
      { id: 'q5.3-2', question: 'Co to jest project dependency?', options: ['npm dependency', 'Setup project który musi przejść przed głównym', 'Import', 'Konfiguracja'], correctAnswer: 1 },
      { id: 'q5.3-3', question: 'Jak rozszerzyć bazową konfigurację?', options: ['Nie da się', 'import baseConfig; export default defineConfig({ ...baseConfig, /* override */ })', 'Tylko przez merge', 'Przez CLI'], correctAnswer: 1 },
      { id: 'q5.3-4', question: 'Co robi globalSetup?', options: ['Nic', 'Uruchamia się RAZ przed wszystkimi testami – idealne do auth', 'Setup per test', 'Konfiguracja przeglądarki'], correctAnswer: 1 },
      { id: 'q5.3-5', question: 'Co to jest sharding?', options: ['Typ testu', 'Dzielenie testów na części uruchamiane równolegle na różnych maszynach', 'Nowy runner', 'Plugin'], correctAnswer: 1 },
      { id: 'q5.3-6', question: 'Jak skonfigurować web server w Playwright?', options: ['Nie da się', 'webServer: { command, url, timeout } w config', 'Tylko zewnętrznie', 'Przez npm script'], correctAnswer: 1 },
      { id: 'q5.3-7', question: 'Co robi reuseExistingServer?', options: ['Nic', 'Nie uruchamia nowego serwera jeśli już działa – oszczędza czas lokalnie', 'Zawsze restartuje', 'Wyłącza serwer'], correctAnswer: 1 },
      { id: 'q5.3-8', question: 'Jak wykryć CI environment?', options: ['Nie da się', '!!process.env.CI', 'Tylko przez nazwę', 'Przez plik'], correctAnswer: 1 },
      { id: 'q5.3-9', question: 'Co robi forbidOnly?', options: ['Nic', 'Blokuje test.only() – bezpieczeństwo w CI', 'Zezwala na only', 'Wyłącza testy'], correctAnswer: 1 },
      { id: 'q5.3-10', question: 'Jak skonfigurować wiele reporterów?', options: ['Nie da się', "reporter: [['html'], ['json'], ['junit']]", 'Tylko jeden', 'Przez CLI'], correctAnswer: 1 },
    ],
    references: [
      { title: 'Playwright Configuration', url: 'https://playwright.dev/docs/test-configuration' },
      { title: 'Global Setup', url: 'https://playwright.dev/docs/test-global-setup-teardown' },
    ],
    tipsAndTricks: [
      '💡 Base config + extends dla dev/staging/CI – DRY principle.',
      '💡 reuseExistingServer: !process.env.CI oszczędza czas lokalnie.',
      '💡 Wiele reporterów jednocześnie – HTML dla dev, JUnit dla CI, JSON dla dashboardu.',
      '💡 globalSetup do logowania – wykonuje się raz, oszczędza minuty w dużych suitach.',
    ],
    commonMistakes: [
      { mistake: 'Kopiowanie konfiguracji między środowiskami', solution: 'Użyj base config i extends – jedna zmiana aktualizuje wszystkie środowiska.' },
      { mistake: 'Brak forbidOnly w CI', solution: 'Zawsze dodaj forbidOnly: !!process.env.CI – test.only() w CI to katastrofa.' },
    ],
  },
};
