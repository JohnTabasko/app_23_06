import type { Lesson } from '../../../renderer/types';
export const lesson5_4: Lesson = {
  id: '5.4', moduleId: 5, title: 'Parallelization i Sharding', duration: '90 min',
  description: 'Skaluj testy: workers, fullyParallel, sharding, serial vs parallel, race conditions',
  order: 4, difficulty: 'intermediate',
  tags: ['parallel', 'sharding', 'workers', 'serial', 'race-conditions', 'CI/CD', 'performance'],
  content: {
    objective: `Po ukończeniu tej lekcji będziesz umiał:
- Konfigurować workers dla optymalnej parallelizacji
- Używać describe.parallel() i describe.serial()
- Implementować sharding dla CI/CD (GitHub Actions, GitLab)
- Wykrywać i naprawiać race conditions
- Optymalizować wydajność dużych suit testowych`,
    theory: `# 5.4: Parallelization i Sharding

## Workers – serce parallelizacji

\`\`\`typescript
// playwright.config.ts
export default defineConfig({
  workers: 4,              // 4 równoległe worker process
  workers: '50%',          // 50% dostępnych CPU
  workers: process.env.CI ? 4 : undefined, // CI: 4, lokalnie: auto
  fullyParallel: true,     // testy równolegle nawet w jednym pliku
});
\`\`\`

## Tryby równoległości

\`\`\`typescript
// 1. FULLY PARALLEL (domyślnie) – wszystkie testy niezależnie
export default defineConfig({ fullyParallel: true });

// 2. PARALLEL per describe – testy w describe równolegle
test.describe.parallel('Równoległe', () => {
  test('A', async () => {}); // wykonują się
  test('B', async () => {}); // jednocześnie!
});

// 3. SERIAL – testy po kolei (dzielą stan)
test.describe.serial('Sekwencyjne', () => {
  test('krok 1', async () => {}); // najpierw to
  test('krok 2', async () => {}); // potem to
  test('krok 3', async () => {}); // na końcu to
});

// 4. MIESZANY – konfiguracja per describe
test.describe.configure({ mode: 'serial', retries: 2, timeout: 60000 });
\`\`\`

## Sharding – skala horyzontalna

\`\`\`bash
# Podziel testy na 4 maszyny
npx playwright test --shard=1/4  # maszyna 1
npx playwright test --shard=2/4  # maszyna 2
npx playwright test --shard=3/4  # maszyna 3
npx playwright test --shard=4/4  # maszyna 4

# Połącz raporty
npx playwright merge-reports --reporter=html ./blob-reports
\`\`\`

## GitHub Actions – sharding matrix

\`\`\`yaml
name: Playwright Tests
on: [push]
jobs:
  test:
    strategy:
      fail-fast: false
      matrix:
        shardIndex: [1, 2, 3, 4]
        shardTotal: [4]
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
      - run: npm ci
      - run: npx playwright install --with-deps chromium
      - run: npx playwright test --shard=\${{ matrix.shardIndex }}/\${{ matrix.shardTotal }}
      - uses: actions/upload-artifact@v4
        if: always()
        with:
          name: blob-report-\${{ matrix.shardIndex }}
          path: blob-report/
  merge-reports:
    if: always()
    needs: [test]
    steps:
      - uses: actions/download-artifact@v4
        with: { path: all-blob-reports, pattern: 'blob-report-*', merge-multiple: true }
      - run: npx playwright merge-reports --reporter=html ./all-blob-reports
      - uses: actions/upload-artifact@v4
        with: { name: html-report, path: playwright-report }
\`\`\`

## Test isolation – klucz do parallel

\`\`\`typescript
// ✅ DOBRZE – testy niezależne
test('test A', async ({ page }) => {
  await page.goto('/users');
  await expect(page.locator('h1')).toHaveText('Users');
});

test('test B', async ({ page }) => {
  await page.goto('/products'); // Niezależny!
  await expect(page.locator('h1')).toHaveText('Products');
});

// ❌ ŹLE – testy zależne (stan z A wpływa na B)
let userId: string;
test('test A – create', async ({ page }) => {
  userId = '123'; // NIGDY nie współdziel stanu między testami!
});
test('test B – delete', async ({ page }) => {
  await page.goto('/users/' + userId); // ❌ flaky!
});
\`\`\`

## Worker-scoped resources

\`\`\`typescript
// Każdy worker dostaje własną bazę danych
const test = base.extend<{}, { db: Database }>({
  db: [async ({}, use) => {
    const db = await Database.create();
    await db.migrate();
    await use(db);
    await db.drop();
  }, { scope: 'worker' }],
});
// Wszystkie testy w jednym workerze współdzielą db
// Różne workery mają różne instancje db
\`\`\`

## Race conditions – jak unikać

\`\`\`typescript
// ❌ RACE: click wywołuje nawigację, ale sprawdźenie URL może być za wcześnie
await page.click('button');
await expect(page).toHaveURL('/next'); // może failować!

// ✅ BEZPIECZNIE: Promise.all z waitForURL
await Promise.all([
  page.waitForURL('**/next'),
  page.click('button'),
]);
await expect(page).toHaveURL('/next'); // już bezpiecznie
\`\`\`

## Worker count – ile ustawić?

| Środowisko | Workers | Powód |
|-----------|---------|-------|
| Lokalny dev | auto (CPU - 1) | Nie obciążaj maszyny |
| CI (2 CPU) | 2-4 | CI ma ograniczone zasoby |
| CI (8 CPU) | 6-8 | Zostaw 1-2 CPU na system |
| Sharding | 1-2 per shard | Shard to osobna maszyna |

## Diagnozowanie bottlenecków

\`\`\`bash
# Znajdź najwolniejsze testy
npx playwright test --reporter=list | sort -t'(' -k2 -rn | head -20

# Sprawdź który test blokuje parallelizację (serial)
grep -r "describe.serial" tests/
\`\`\`

## Rozdział podręcznikowy

### Wprowadzenie

Zagadnienie **Parallelization i Sharding** należy rozumieć nie jako pojedynczą technikę, lecz jako fragment większego systemu jakości. W profesjonalnym projekcie tester full stack porusza się pomiędzy wymaganiami biznesowymi, kodem aplikacji, interfejsem użytkownika, API, bazą danych, środowiskiem uruchomieniowym i procesem dostarczania. Ta lekcja mieści się w obszarze **automatyzacji interfejsu użytkownika i API**, a więc koncentruje się na projektowaniu wiarygodnych testów na styku przeglądarki, sieci i aplikacji.

Zakres lekcji można streścić następująco: Skaluj testy: workers, fullyParallel, sharding, serial vs parallel, race conditions.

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

test('Parallelization i Sharding: scenariusz opisany językiem domeny', async ({ page }, testInfo) => {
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
test.describe.parallel('Niezależne testy produktów', () => {
  test('lista produktów', async ({ page }) => {
    await page.goto('/products');
    await expect(page.locator('.product-card')).toHaveCount(10);
  });
  test('szczegóły produktu', async ({ page }) => {
    await page.goto('/products/1');
    await expect(page.locator('.price')).toBeVisible();
  });
  test('wyszukiwarka', async ({ page }) => {
    await page.goto('/products');
    await page.getByPlaceholder('Szukaj').fill('laptop');
    await page.getByRole('button', { name: 'Szukaj' }).click();
    await expect(page.locator('.product-card')).toHaveCount(3);
  });
});`,
    ],
    exercises: [
      { id: 'ex-5.4-1', title: 'Optymalny worker count', description: 'Skonfiguruj workers dla lokalnego dev i CI.' },
      { id: 'ex-5.4-2', title: 'describe.parallel() vs describe.serial()', description: 'Zaimplementuj oba tryby dla różnych scenariuszy.' },
      { id: 'ex-5.4-3', title: 'Sharding w GitHub Actions', description: 'Skonfiguruj matrix strategy z 4 shardami.' },
      { id: 'ex-5.4-4', title: 'Worker-scoped DB fixture', description: 'Stwórz fixture z scope: worker dla bazy danych.' },
      { id: 'ex-5.4-5', title: 'Wykryj i napraw race condition', description: 'Znajdź test który failuje tylko w parallel i napraw go.' },
      { id: 'ex-5.4-6', title: 'Bottleneck detection', description: 'Zlokalizuj najwolniejsze testy i sekcje serial.' },
    ],
    quiz: [
      { id: 'q5.4-1', question: 'Co to jest parallelization?', options: ['Sekwencyjne testy', 'Uruchamianie testów jednocześnie na wielu workerach', 'Nowy runner', 'Plugin'], correctAnswer: 1 },
      { id: 'q5.4-2', question: 'Jaka jest różnica między parallel a serial?', options: ['To samo', 'Parallel = testy jednocześnie, serial = po kolei', 'Serial jest szybszy', 'Parallel nie istnieje'], correctAnswer: 1 },
      { id: 'q5.4-3', question: 'Co to jest worker process?', options: ['Proces Node.js', 'Niezależny proces Node.js wykonujący testy równolegle', 'Przeglądarka', 'Plugin'], correctAnswer: 1 },
      { id: 'q5.4-4', question: 'Co robi --shard flag?', options: ['Nic', 'Dzieli testy na części: --shard=1/4', 'Usuwa testy', 'Scala testy'], correctAnswer: 1 },
      { id: 'q5.4-5', question: 'Kiedy użyć describe.serial()?', options: ['Zawsze', 'Gdy testy są zależne (krok 1 → krok 2 → krok 3)', 'Nigdy', 'Tylko w CI'], correctAnswer: 1 },
      { id: 'q5.4-6', question: 'Co to jest test independence?', options: ['Nic', 'Testy nie polegają na sobie – każdy działa w izolacji', 'Testy zależne', 'Nowy wzorzec'], correctAnswer: 1 },
      { id: 'q5.4-7', question: 'Co to jest race condition?', options: ['Wyścig', 'Gdy kolejność operacji wpływa na wynik – test failuje losowo', 'Szybki test', 'Nowy bug'], correctAnswer: 1 },
      { id: 'q5.4-8', question: 'Kiedy użyć worker-scoped fixture?', options: ['Zawsze', 'Dla drogich zasobów współdzielonych (DB) – tworzone raz per worker', 'Nigdy', 'Tylko dla page'], correctAnswer: 1 },
      { id: 'q5.4-9', question: 'Jak obliczyć optymalną liczbę workerów?', options: ['Zawsze 1', 'CPU - 1 (lokalnie), 2-4 na CPU (CI)', 'Zawsze max', 'Nie da się'], correctAnswer: 1 },
      { id: 'q5.4-10', question: 'Co to jest blob reporter?', options: ['Nowy format', 'Reporter który zapisuje dane do scalania raportów z shardów', 'HTML reporter', 'JSON reporter'], correctAnswer: 1 },
    ],
    references: [
      { title: 'Playwright Parallelism Guide', url: 'https://playwright.dev/docs/test-parallel' },
      { title: 'Sharding Guide', url: 'https://playwright.dev/docs/test-sharding' },
    ],
    tipsAndTricks: [
      '💡 fullyParallel: true + test independence = maksymalna wydajność.',
      '💡 Sharding dopiero gdy pojedyncza maszyna nie daje rady (500+ testów).',
      '💡 Worker-scoped fixture dla DB – każdy worker dostaje własną instancję.',
      '💡 Promise.all z waitForURL + click to bezpieczny pattern na nawigację.',
      '💡 W CI: workers=2-4 na CPU, resztę przez sharding.',
    ],
    commonMistakes: [
      { mistake: 'Testy zależne od siebie (shared state)', solution: 'Każdy test musi być niezależny. Używaj beforeEach do tworzenia świeżego stanu.' },
      { mistake: 'Zbyt dużo workerów na słabej maszynie', solution: 'Zbyt dużo workerów powoduje thrashing. Testuj optymalną liczbę.' },
    ],
  },
};
