import type { Lesson } from '../../../renderer/types';
export const lesson5_1: Lesson = {
  id: '5.1', moduleId: 5, title: 'Playwright Test Runner - Complete Guide', duration: '120 min',
  description: 'Opanuj test(), describe(), hooks, steps, annotations, retries, timeouts i tryby wykonania',
  order: 1, difficulty: 'intermediate',
  tags: ['test-runner', 'describe', 'hooks', 'test-step', 'retry', 'tags', 'timeout', 'parallel'],
  content: {
    objective: `Po ukończeniu tej lekcji będziesz umiał:
- Strukturyzować testy z test() i test.describe()
- Używać hooków (beforeEach, afterAll, beforeAll, afterEach)
- Stosować test.step() dla czytelnych raportów
- Konfigurować retry, timeouty i adnotacje (skip, only, fixme, fail)
- Uruchamiać testy w trybie serial, parallel, UI i debug`,
    theory: `# 5.1: Playwright Test Runner

## Struktura testu

\`\`\`typescript
import { test, expect } from '@playwright/test';

test.describe('Feature: Logowanie', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
  });

  test('poprawne dane → dashboard', async ({ page }) => {
    await page.getByLabel('Email').fill('user@test.pl');
    await page.getByLabel('Hasło').fill('pass123');
    await page.getByRole('button', { name: 'Zaloguj' }).click();
    await expect(page).toHaveURL('/dashboard');
  });

  test('złe hasło → błąd', async ({ page }) => {
    await page.getByLabel('Email').fill('user@test.pl');
    await page.getByLabel('Hasło').fill('zle');
    await page.getByRole('button', { name: 'Zaloguj' }).click();
    await expect(page.locator('.error')).toContainText('Nieprawidłowe');
  });
});
\`\`\`

## Hooks – kolejność wykonania

\`\`\`typescript
test.describe('Grupa testów', () => {
  test.beforeAll(async () => { /* RAZ przed wszystkimi */ });
  test.beforeEach(async () => { /* przed KAŻDYM testem */ });
  test.afterEach(async () => { /* po KAŻDYM teście */ });
  test.afterAll(async () => { /* RAZ po wszystkich */ });

  // Kolejność: beforeAll → beforeEach → test → afterEach → beforeEach → test → afterEach → afterAll
});
\`\`\`

## Test Annotations

\`\`\`typescript
test.skip('pomiń tymczasowo', async ({ page }) => { });
test.skip(process.env.CI === 'true', 'Nie działa w CI');
test.fixme('do naprawienia później', async ({ page }) => { });
test.fail('oczekiwany fail – znany bug', async ({ page }) => {
  expect(true).toBe(false); // test przejdzie jeśli FAKTYCZNIE failnie
});
test.slow('wolny test – podwaja timeout', async ({ page }) => {
  // timeout automatycznie ×2 (60s → 120s)
});
test.only('uruchom TYLKO ten test', async ({ page }) => { });
// ❌ Uwaga: tylko do developmentu! forbidOnly w CI to zablokuje.
\`\`\`

## test.step() – czytelne raporty

\`\`\`typescript
test('rejestracja z test.step()', async ({ page }) => {
  await test.step('Otwórz formularz', async () => {
    await page.goto('/register');
  });
  await test.step('Wypełnij dane', async () => {
    await page.getByLabel('Imię').fill('Jan');
    await page.getByLabel('Email').fill('jan@test.pl');
  });
  await test.step('Wyślij i zweryfikuj', async () => {
    await page.getByRole('button', { name: 'Zarejestruj' }).click();
    await expect(page).toHaveURL('/welcome');
  });
});
// W raporcie zobaczysz 3 nazwane kroki zamiast jednego płaskiego testu!
\`\`\`

## Retry i Timeouty

\`\`\`typescript
// playwright.config.ts
export default defineConfig({
  retries: process.env.CI ? 2 : 0,    // CI: 2 retry, lokalnie: 0
  timeout: 30000,                      // 30s na test
  expect: { timeout: 10000 },          // 10s na asercję
});

// Per-test override
test.setTimeout(60000); // ten test ma 60s

// Dynamiczny timeout
test('test z dynamicznym timeoutem', async ({ page }) => {
  test.setTimeout(120000); // 2 minuty dla wolnego testu
});
\`\`\`

## Tryby wykonania

\`\`\`typescript
// Serial – testy po kolei (gdy współdzielą stan)
test.describe.serial('Przepływ zamówienia', () => {
  test('krok 1: dodaj do koszyka', async () => {});
  test('krok 2: checkout', async () => {});
  test('krok 3: płatność', async () => {});
});

// Parallel – testy równolegle
test.describe.parallel('Niezależne testy', () => {
  test('test A', async () => {});
  test('test B', async () => {});
});

// Konfiguracja per describe
test.describe.configure({ mode: 'serial', retries: 2, timeout: 60000 });
\`\`\`

## Test Tags

\`\`\`typescript
test('Logowanie przez Google @auth @smoke @critical', async ({ page }) => {});
test('Dodanie do koszyka @checkout @regression', async ({ page }) => {});

// Uruchamianie po tagach:
// npx playwright test --grep "@smoke"
// npx playwright test --grep "@critical"
// npx playwright test --grep "@auth|@checkout"
// npx playwright test --grep-invert "@slow"
\`\`\`

## test.info() – metadane testu

\`\`\`typescript
test('test z info', async ({ page }, testInfo) => {
  console.log('Tytuł:', testInfo.title);
  console.log('Plik:', testInfo.file);
  console.log('Retry #:', testInfo.retry);
  console.log('Project:', testInfo.project.name);

  // Załączniki do raportu
  await testInfo.attach('screenshot', {
    body: await page.screenshot(),
    contentType: 'image/png',
  });
});
\`\`\`

## UI Mode i Debug

\`\`\`bash
npx playwright test --ui      # interaktywny explorer testów
npx playwright test --debug    # krok-po-kroku z Inspector
npx playwright test --headed   # widoczna przeglądarka
PWDEBUG=1 npx playwright test  # to samo co --debug
\`\`\`

## Projekt dependencies

\`\`\`typescript
// playwright.config.ts
projects: [
  { name: 'setup', testMatch: /.*\.setup\.ts/ },
  {
    name: 'chromium',
    use: { ...devices['Desktop Chrome'] },
    dependencies: ['setup'], // setup musi przejść zanim chromium się uruchomi
  },
],
\`\`\`

## Rozdział podręcznikowy

### Wprowadzenie

Zagadnienie **Playwright Test Runner - Complete Guide** należy rozumieć nie jako pojedynczą technikę, lecz jako fragment większego systemu jakości. W profesjonalnym projekcie tester full stack porusza się pomiędzy wymaganiami biznesowymi, kodem aplikacji, interfejsem użytkownika, API, bazą danych, środowiskiem uruchomieniowym i procesem dostarczania. Ta lekcja mieści się w obszarze **automatyzacji interfejsu użytkownika i API**, a więc koncentruje się na projektowaniu wiarygodnych testów na styku przeglądarki, sieci i aplikacji.

Zakres lekcji można streścić następująco: Opanuj test(), describe(), hooks, steps, annotations, retries, timeouts i tryby wykonania.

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

test('Playwright Test Runner - Complete Guide: scenariusz opisany językiem domeny', async ({ page }, testInfo) => {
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
      `import { test, expect } from '@playwright/test';
test.describe('Test Runner w akcji', () => {
  test.beforeAll(async () => console.log('🚀 Start suite'));
  test.beforeEach(async ({ page }) => { await page.goto('/'); });
  test('test 1 @smoke', async ({ page }) => {
    await test.step('Sprawdź tytuł', async () => {
      await expect(page).toHaveTitle(/Home/);
    });
  });
  test('test 2 @regression', async ({ page }) => {
    await expect(page.locator('h1')).toBeVisible();
  });
  test.afterEach(async ({ page }, testInfo) => {
    if (testInfo.status === 'failed') {
      await page.screenshot({ path: \`fail-\${testInfo.title}.png\` });
    }
  });
  test.afterAll(async () => console.log('✅ Suite done'));
});`,
    ],
    exercises: [
      { id: 'ex-5.1-1', title: 'Test suite z nested describes', description: 'Stwórz zhierarchizowaną strukturę testów z describe.' },
      { id: 'ex-5.1-2', title: 'beforeEach i afterEach hooks', description: 'Dodaj setup/cleanup do grupy testów.' },
      { id: 'ex-5.1-3', title: 'test.skip() warunkowe', description: 'Pomiń test gdy zmienna środowiskowa CI=true.' },
      { id: 'ex-5.1-4', title: 'test.step() dla złożonego flow', description: 'Podziel test na 3 nazwane kroki.' },
      { id: 'ex-5.1-5', title: 'test.serial() dla zależnych testów', description: 'Uruchom 3 testy sekwencyjnie (koszyk → checkout → płatność).' },
      { id: 'ex-5.1-6', title: 'Test tags i filtrowanie', description: 'Oznacz testy @smoke i @critical, uruchom tylko smoke.' },
      { id: 'ex-5.1-7', title: 'test.info() z attachments', description: 'Dodaj screenshot jako załącznik do raportu.' },
    ],
    quiz: [
      { id: 'q5.1-1', question: 'Jaka jest różnica między test() a test.describe()?', options: ['To samo', 'test() to pojedynczy test, describe() grupuje testy', 'describe() jest szybsze', 'test() nie istnieje'], correctAnswer: 1 },
      { id: 'q5.1-2', question: 'Co robi test.skip()?', options: ['Usuwa test', 'Pomija test (nie wykonuje go)', 'Tylko loguje', 'Przerywa suite'], correctAnswer: 1 },
      { id: 'q5.1-3', question: 'Kiedy użyć beforeEach vs beforeAll?', options: ['To samo', 'beforeEach przed każdym testem, beforeAll raz przed wszystkimi', 'beforeAll częściej', 'beforeEach tylko raz'], correctAnswer: 1 },
      { id: 'q5.1-4', question: 'Co robi test.step()?', options: ['Nic', 'Tworzy nazwany krok w teście – poprawia czytelność raportów', 'Pomija krok', 'Debuguje'], correctAnswer: 1 },
      { id: 'q5.1-5', question: 'Co robi test.fixme()?', options: ['Usuwa test', 'Oznacza test jako "do naprawienia" – nie jest uruchamiany', 'Naprawia test', 'Skip z komentarzem'], correctAnswer: 1 },
      { id: 'q5.1-6', question: 'Jaka jest różnica między serial a parallel?', options: ['To samo', 'Serial = testy po kolei, parallel = równolegle', 'Parallel nie istnieje', 'Serial jest szybszy'], correctAnswer: 1 },
      { id: 'q5.1-7', question: 'Co robi test.slow()?', options: ['Nic', 'Podwaja timeout testu (×2)', 'Spowalnia przeglądarkę', 'Dodaje delay'], correctAnswer: 1 },
      { id: 'q5.1-8', question: 'Co to jest test.info()?', options: ['Log', 'Obiekt z metadanymi testu (tytuł, plik, retry, projekt)', 'Konfiguracja', 'Błąd'], correctAnswer: 1 },
      { id: 'q5.1-9', question: 'Jak filtrować testy po tagach?', options: ['Nie da się', 'npx playwright test --grep "@smoke"', 'Tylko w UI', 'Przez konfigurację'], correctAnswer: 1 },
      { id: 'q5.1-10', question: 'Co robi forbidOnly w config?', options: ['Nic', 'Blokuje test.only() w CI – zapobiega przypadkowemu pominięciu testów', 'Zezwala na only', 'Wyłącza testy'], correctAnswer: 1 },
      { id: 'q5.1-11', question: 'Co robi test.fail()?', options: ['Zawsze failuje', 'Test przechodzi TYLKO jeśli failnie – do znanych bugów', 'Ignoruje błędy', 'Retry'], correctAnswer: 1 },
      { id: 'q5.1-12', question: 'Jaka jest timeout hierarchy?', options: ['Brak', 'Global → test → expect/action/navigation', 'Tylko global', 'Tylko per test'], correctAnswer: 1 },
      { id: 'q5.1-13', question: 'Co robi test.setTimeout()?', options: ['Nic', 'Ustawia timeout dla bieżącego testu', 'Globalny timeout', 'Timeout asercji'], correctAnswer: 1 },
      { id: 'q5.1-14', question: 'Jak działa tryb --ui?', options: ['Nic', 'Uruchamia interaktywny explorer testów z time-travel debugging', 'Konsola', 'Headless'], correctAnswer: 1 },
      { id: 'q5.1-15', question: 'Co to są project dependencies?', options: ['Zależności npm', 'Setup project musi przejść zanim główny project się uruchomi', 'Importy', 'Konfiguracja'], correctAnswer: 1 },
    ],
    references: [
      { title: 'Playwright Test Runner', url: 'https://playwright.dev/docs/writing-tests' },
      { title: 'Test Hooks', url: 'https://playwright.dev/docs/api/class-test' },
      { title: 'Annotations Guide', url: 'https://playwright.dev/docs/test-annotations' },
    ],
    tipsAndTricks: [
      '💡 test.step() to darmowa dokumentacja – używaj zawsze dla złożonych testów.',
      '💡 forbidOnly: !!process.env.CI chroni przed przypadkowym .only() na produkcji.',
      '💡 test.slow() zamiast ręcznego test.setTimeout() – czytelniej wyraża intencję.',
      '💡 test.fail() dla znanych bugów – test będzie przypominał o naprawie.',
    ],
    commonMistakes: [
      { mistake: 'test.only() zostawiony w kodzie', solution: 'Zawsze usuwaj .only() przed commitem. Używaj forbidOnly w CI.' },
      { mistake: 'Zbyt płaskie testy bez describe', solution: 'Grupuj testy w describe według funkcjonalności – łatwiej nawigować.' },
    ],
  },
};
