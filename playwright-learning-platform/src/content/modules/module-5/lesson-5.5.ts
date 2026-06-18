import type { Lesson } from '../../../renderer/types';
export const lesson5_5: Lesson = {
  id: '5.5', moduleId: 5, title: 'Test Organization i Tagging', duration: '75 min',
  description: 'Organizuj testy profesjonalnie: struktura, nazewnictwo, tagi, smoke/regression, CI/CD pipeline',
  order: 5, difficulty: 'intermediate',
  tags: ['organization', 'tagging', 'smoke', 'regression', 'naming', 'suites', 'CI/CD'],
  content: {
    objective: `Po ukończeniu tej lekcji będziesz umiał:
- Organizować testy według feature, typu i priorytetu
- Stosować konwencje nazewnictwa (Given-When-Then)
- Implementować system tagów (@smoke, @regression, @critical)
- Tworzyć smoke i regression suity dla CI/CD
- Zarządzać dużymi suitami testowymi`,
    theory: `# 5.5: Test Organization i Tagging

## Strategie organizacji

\`\`\`
tests/
├── e2e/                    # End-to-end
│   ├── auth/              # Feature: autoryzacja
│   │   ├── login.spec.ts
│   │   └── register.spec.ts
│   ├── products/          # Feature: produkty
│   │   ├── list.spec.ts
│   │   └── details.spec.ts
│   └── checkout/          # Feature: koszyk
│       └── purchase.spec.ts
├── api/                   # API tests
│   └── users.api.spec.ts
├── visual/                # Visual regression
│   └── homepage.spec.ts
├── smoke/                 # Smoke tests (krytyczne)
│   └── critical-path.spec.ts
└── regression/            # Pełna regresja
    └── full-flow.spec.ts
\`\`\`

## Konwencje nazewnictwa – Given-When-Then

\`\`\`typescript
// Format: "Given [stan początkowy] when [akcja] then [oczekiwany rezultat]"
test('given empty cart when user adds item then cart shows 1 item', async () => {});
test('given logged-in user when clicks logout then redirects to homepage', async () => {});
test('when invalid email entered then error message is shown', async () => {});

// Krótsza forma
test('powinien pokazać błąd przy nieprawidłowym haśle', async () => {});
test('powinien przekierować na dashboard po zalogowaniu', async () => {});
\`\`\`

## System tagów

\`\`\`typescript
// Priorytet
test('Logowanie @critical @smoke @auth', async ({ page }) => {});
test('Zmiana awatara @medium @regression @profile', async ({ page }) => {});
test('Eksport PDF @low @regression @reports', async ({ page }) => {});

// Typ testu
test('API: pobierz użytkowników @api @regression', async ({ request }) => {});
test('Visual: homepage @visual @regression', async ({ page }) => {});

// Status
test('Nowy feature @wip', async ({ page }) => {});
test('Znany bug #1234 @broken @bug', async ({ page }) => {
  test.fail(); // test przechodzi gdy failnie
});

// Środowisko
test('Production-only feature @prod', async ({ page }) => {});
test('Mobile layout @mobile @responsive', async ({ page }) => {});
\`\`\`

## Uruchamianie po tagach

\`\`\`bash
# Smoke tests
npx playwright test --grep "@smoke"

# Critical tests
npx playwright test --grep "@critical"

# Wszystko oprócz wolnych
npx playwright test --grep-invert "@slow"

# Auth LUB checkout
npx playwright test --grep "@auth|@checkout"

# Regression ale NIE visual
npx playwright test --grep "@regression" --grep-invert "@visual"

# Tylko API
npx playwright test --grep "@api" tests/api/

# W configu
export default defineConfig({ grep: /@smoke/, grepInvert: /@slow/ });
\`\`\`

## Smoke vs Regression

| Cecha | Smoke | Regression |
|-------|-------|------------|
| Cel | Szybka weryfikacja krytycznych ścieżek | Pełna weryfikacja |
| Czas | 2-5 min | 20-60+ min |
| Uruchamianie | Każdy PR | Nightly / przed releasem |
| Zakres | 10-20 testów | Wszystkie testy |
| Tag | @smoke | @regression |

## CI/CD Pipeline

\`\`\`yaml
# GitHub Actions – PR checks (smoke)
name: PR Checks
on: [pull_request]
jobs:
  smoke:
    steps:
      - run: npx playwright test --grep "@smoke"

# Nightly regression
name: Nightly Regression
on: { schedule: [{ cron: '0 3 * * *' }] }
jobs:
  regression:
    steps:
      - run: npx playwright test --grep "@regression"
\`\`\`

## Test metadata

\`\`\`typescript
test('krytyczny test', async ({ page }, testInfo) => {
  // Dostęp do metadanych
  console.log('Tytuł:', testInfo.title);
  console.log('Plik:', testInfo.file);
  console.log('Project:', testInfo.project.name);
  console.log('Timeout:', testInfo.timeout);

  // Dodaj metadane do raportu
  testInfo.annotations.push({ type: 'issue', description: 'PROJ-1234' });
  testInfo.annotations.push({ type: 'owner', description: 'team-frontend' });
});
\`\`\`

## Role-based organization

\`\`\`typescript
test.describe('Admin', () => {
  test.use({ storageState: 'auth/admin.json' });
  test('zarządzanie użytkownikami @admin @critical', async () => {});
  test('konfiguracja systemu @admin @regression', async () => {});
});

test.describe('User', () => {
  test.use({ storageState: 'auth/user.json' });
  test('przeglądanie produktów @user @critical', async () => {});
  test('edycja profilu @user @regression', async () => {});
});

test.describe('Guest', () => {
  test('rejestracja @guest @critical', async () => {});
  test('przeglądanie ofert @guest @regression', async () => {});
});
\`\`\`

## Skalowanie dużych suit

\`\`\`bash
# Znajdź testy bez tagów
grep -rL "@smoke\|@regression\|@critical" tests/

# Znajdź powolne testy (>10s)
npx playwright test --reporter=list 2>&1 | grep -E "^\s*[0-9]+\.[0-9]+s"

# Policz testy per tag
grep -r "@smoke" tests/ | wc -l
grep -r "@regression" tests/ | wc -l

# Znajdź test.only()
grep -r "test.only" tests/
\`\`\``,
    codeExamples: [
      `import { test, expect } from '@playwright/test';
test.describe('Logowanie @auth', () => {
  test('poprawne dane @smoke @critical', async ({ page }) => {
    await page.goto('/login');
    await page.getByLabel('Email').fill('test@test.pl');
    await page.getByLabel('Hasło').fill('pass123');
    await page.getByRole('button', { name: 'Zaloguj' }).click();
    await expect(page).toHaveURL('/dashboard');
    await expect(page.locator('.welcome')).toContainText('Witaj');
  });
  test('złe hasło @regression', async ({ page }) => {
    await page.goto('/login');
    await page.getByLabel('Email').fill('test@test.pl');
    await page.getByLabel('Hasło').fill('zle');
    await page.getByRole('button', { name: 'Zaloguj' }).click();
    await expect(page.locator('.error')).toContainText('Nieprawidłowe');
  });
});`,
      `// CI: npm run test:smoke
// package.json
{ "scripts": {
  "test:smoke": "npx playwright test --grep @smoke",
  "test:regression": "npx playwright test --grep @regression",
  "test:critical": "npx playwright test --grep @critical"
}}`,
    ],
    exercises: [
      { id: 'ex-5.5-1', title: 'Organizuj testy według feature', description: 'Przenieś testy do struktury e2e/auth/, e2e/products/, itd.' },
      { id: 'ex-5.5-2', title: 'Implementuj system tagów', description: 'Dodaj @smoke, @regression, @critical do istniejących testów.' },
      { id: 'ex-5.5-3', title: 'Smoke suite', description: 'Stwórz npm script test:smoke uruchamiający tylko @smoke.' },
      { id: 'ex-5.5-4', title: 'CI pipeline z smoke + regression', description: 'Skonfiguruj GitHub Actions: smoke na PR, regression nightly.' },
      { id: 'ex-5.5-5', title: 'Role-based organization', description: 'Zorganizuj testy według ról: Admin, User, Guest.' },
      { id: 'ex-5.5-6', title: 'Test metadata', description: 'Dodaj annotations do testów (issue, owner).' },
    ],
    quiz: [
      { id: 'q5.5-1', question: 'Co to jest test tagging?', options: ['Komentarze', 'Dodawanie @tagów w tytule testu do filtrowania', 'Nowy typ testu', 'Plugin'], correctAnswer: 1 },
      { id: 'q5.5-2', question: 'Jaka jest różnica między smoke a regression?', options: ['To samo', 'Smoke = szybkie krytyczne (2-5 min), regression = pełne (20-60+ min)', 'Regression jest szybsze', 'Smoke nie istnieje'], correctAnswer: 1 },
      { id: 'q5.5-3', question: 'Jak filtrować testy po tagach?', options: ['Nie da się', 'npx playwright test --grep "@smoke"', 'Tylko w kodzie', 'Przez nazwę pliku'], correctAnswer: 1 },
      { id: 'q5.5-4', question: 'Co to jest --grep-invert?', options: ['Nic', 'Odwraca filtr – uruchamia testy NIE pasujące do wzorca', 'Podwaja grep', 'Ignoruje'], correctAnswer: 1 },
      { id: 'q5.5-5', question: 'Kiedy użyć @critical tag?', options: ['Nigdy', 'Dla testów które MUSZĄ przejść – krytyczne ścieżki biznesowe', 'Zawsze', 'Tylko dla API'], correctAnswer: 1 },
      { id: 'q5.5-6', question: 'Jak zorganizować testy według feature?', options: ['Płasko', 'tests/e2e/auth/, tests/e2e/products/, tests/e2e/checkout/', 'Alfabetycznie', 'Jeden folder'], correctAnswer: 1 },
      { id: 'q5.5-7', question: 'Co to jest Given-When-Then w nazwach testów?', options: ['Nowy syntax', 'Konwencja: Given [stan] when [akcja] then [rezultat]', 'Typ testu', 'Plugin'], correctAnswer: 1 },
      { id: 'q5.5-8', question: 'Jak skonfigurować smoke tests na PR?', options: ['Nie da się', 'GitHub Actions: on: pull_request → run smoke', 'Tylko ręcznie', 'Przez cron'], correctAnswer: 1 },
      { id: 'q5.5-9', question: 'Co to są test annotations?', options: ['Komentarze', 'Metadane testu (issue, owner, type)', 'Nowy typ', 'Błąd'], correctAnswer: 1 },
      { id: 'q5.5-10', question: 'Jak skalować duże suite testowe?', options: ['Więcej RAM', 'Dobra organizacja + tagi + sharding + CI pipeline', 'Mniej testów', 'Nowy komputer'], correctAnswer: 1 },
    ],
    references: [
      { title: 'Playwright Test Organization', url: 'https://playwright.dev/docs/writing-tests' },
      { title: 'Test Annotations', url: 'https://playwright.dev/docs/test-annotations' },
    ],
    tipsAndTricks: [
      '💡 Minimum 3 tagi: @smoke (PR), @regression (nightly), @critical (zawsze).',
      '💡 Given-When-Then w nazwach testów – czytelniejsze raporty błędów.',
      '💡 Role-based describe z test.use(storageState) – czysta separacja.',
      '💡 npm scripts: test:smoke, test:regression, test:critical – łatwe CI.',
    ],
    commonMistakes: [
      { mistake: 'Brak tagów w testach', solution: 'Każdy test powinien mieć minimum @smoke lub @regression.' },
      { mistake: 'Płaska struktura folderów', solution: 'tests/e2e/auth/ zamiast wszystkich testów w jednym folderze.' },
    ],
  },
};
