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
// ❌ RACE: click wywołuje nawigację, ale sprawdzenie URL może być za wcześnie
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
\`\`\``,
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
