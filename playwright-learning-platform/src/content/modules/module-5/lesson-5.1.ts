import type { Lesson } from '../../../renderer/types';

export const lesson5_1: Lesson = {
  "id": "5.1",
  "moduleId": 5,
  "title": "Playwright Test Runner",
  "duration": "120 min",
  "description": "test(), describe(), hooks, steps, annotations, testInfo, retries, timeouts i tryby wykonania w Playwright Test.",
  "order": 1,
  "difficulty": "intermediate",
  "tags": [
    "test-runner",
    "describe",
    "hooks",
    "test-step",
    "annotations",
    "testInfo"
  ],
  "content": {
    "objective": "Po ukończeniu lekcji rozumiesz Playwright Test Runner jako mechanizm organizujący wykonanie testów, potrafisz używać describe, hooks, test.step, annotations i testInfo w sposób zwiększający czytelność oraz diagnostykę.",
    "theory": "# Playwright Test Runner\n\n## 1. Runner jako silnik projektu testowego\n\nPlaywright Test Runner odpowiada za więcej niż samo wywołanie funkcji testowych. Organizuje izolację testów, równoległość, retry, timeouty, raportowanie, projekty, fixtures i artefakty. To centrum wykonawcze frameworka. Jeśli konfiguracja runnera jest chaotyczna, nawet dobrze napisane testy będą trudne w utrzymaniu.\n\n## 2. test i describe\n\n`test()` definiuje pojedynczy scenariusz. `test.describe()` grupuje scenariusze o wspólnym kontekście. Grupowanie powinno pomagać czytelnikowi: moduł funkcjonalny, rola użytkownika, typ przepływu. Nie twórz zagnieżdżeń tylko po to, aby odzwierciedlić strukturę folderów.\n\n## 3. Hooks\n\n`beforeEach`, `afterEach`, `beforeAll`, `afterAll` są użyteczne, ale łatwo nadużywane. Jeżeli w hooku ukryjesz pół scenariusza biznesowego, test stanie się nieczytelny. Hooki powinny przygotowywać oczywisty kontekst lub sprzątać zasoby. Złożony setup lepiej przenieść do fixture lub helpera o nazwie domenowej.\n\n## 4. test.step\n\n`test.step` zamienia test w czytelną narrację w raporcie i trace. Pomaga szczególnie w dłuższych scenariuszach: Arrange, Act, Assert, cleanup. Kroki powinny opisywać intencję, nie techniczny detal każdego kliknięcia.\n\n## 5. annotations i testInfo\n\nAdnotacje pozwalają dodać metadane: właściciela, link do wymagania, ryzyko, ticket, typ testu. `testInfo` daje dostęp do statusu testu, ścieżek artefaktów, retry, projektu i możliwości dodania attachmentów. Dzięki temu raport staje się narzędziem diagnozy, nie tylko listą pass/fail.\n\n## 6. Retries i timeouts\n\nRetry w CI bywa przydatne, ale nie może zastępować naprawy flaky testów. Timeout powinien wynikać z wymagań scenariusza. Test oznaczony jako `slow` powinien mieć powód, a nie być work-aroundem.\n\n## 7. Podsumowanie\n\nRunner to warstwa organizacji i obserwowalności testów. Profesjonalne użycie runnera sprawia, że suite jest czytelna, szybka, diagnostyczna i możliwa do uruchamiania w CI.\n",
    "codeExamples": [
      "import { test, expect } from '@playwright/test';\n\ntest.describe('Checkout', () => {\n  test('gość może złożyć zamówienie @smoke', async ({ page }, testInfo) => {\n    testInfo.annotations.push({ type: 'risk', description: 'critical revenue flow' });\n\n    await test.step('Otwarcie koszyka', async () => {\n      await page.goto('/cart');\n    });\n\n    await test.step('Złożenie zamówienia', async () => {\n      await page.getByRole('button', { name: 'Złóż zamówienie' }).click();\n    });\n\n    await test.step('Potwierdzenie sukcesu', async () => {\n      await expect(page.getByText('Dziękujemy za zakup')).toBeVisible();\n    });\n  });\n});\n",
      "test.afterEach(async ({ page }, testInfo) => {\n  if (testInfo.status !== testInfo.expectedStatus) {\n    await testInfo.attach('current-url', { body: page.url(), contentType: 'text/plain' });\n    await testInfo.attach('screenshot', { body: await page.screenshot(), contentType: 'image/png' });\n  }\n});\n"
    ],
    "exercises": [
      {
        "id": "ex-5-1-1",
        "title": "Struktura suite",
        "description": "Dla tematu „Playwright Test Runner” zaprojektuj strukturę test.describe/testów lub fixture odpowiadającą realnemu modułowi aplikacji."
      },
      {
        "id": "ex-5-1-2",
        "title": "Diagnostyka testInfo",
        "description": "Dodaj test.step, attachment lub annotations tak, aby raport ułatwiał analizę awarii."
      },
      {
        "id": "ex-5-1-3",
        "title": "Izolacja danych",
        "description": "Opisz, jak dane testowe będą izolowane przy równoległym wykonaniu."
      },
      {
        "id": "ex-5-1-4",
        "title": "Konfiguracja CI",
        "description": "Zaproponuj, które testy uruchamiać w PR, nightly i release pipeline."
      },
      {
        "id": "ex-5-1-5",
        "title": "Refaktor organizacji",
        "description": "Przepisz powtarzalny setup z hooków do fixture albo helpera o jednej odpowiedzialności."
      },
      {
        "id": "ex-5-1-6",
        "title": "Review utrzymywalności",
        "description": "Przygotuj checklistę review dla organizacji testów w tym obszarze."
      }
    ],
    "quiz": [
      {
        "id": "q5-1-1",
        "question": "Jaka jest rola Playwright Test Runnera?",
        "options": [
          "Organizuje uruchamianie testów, izolację, fixtures, raporty i równoległość",
          "Zastępuje aplikację backendową",
          "Służy tylko do screenshotów",
          "Nie ma wpływu na CI"
        ],
        "correctAnswer": 0,
        "explanation": "Runner jest mechanizmem wykonawczym całego projektu testowego."
      },
      {
        "id": "q5-1-2",
        "question": "Kiedy fixture jest dobrym rozwiązaniem?",
        "options": [
          "Gdy powtarzalny kontekst ma jasną odpowiedzialność i jest używany w wielu testach",
          "Gdy chcemy ukryć cały test",
          "Zawsze zamiast asercji",
          "Tylko dla CSS"
        ],
        "correctAnswer": 0,
        "explanation": "Fixture powinien upraszczać setup i dependency injection."
      },
      {
        "id": "q5-1-3",
        "question": "Co jest warunkiem bezpiecznej równoległości?",
        "options": [
          "Izolowane dane, konta i zasoby",
          "Wspólny globalny użytkownik",
          "Brak cleanupu",
          "Jedna baza produkcyjna"
        ],
        "correctAnswer": 0,
        "explanation": "Bez izolacji testy równoległe wpływają na siebie nawzajem."
      },
      {
        "id": "q5-1-4",
        "question": "Do czego służą tagi testów?",
        "options": [
          "Do selekcji suite w CI i opisania intencji testu",
          "Do ukrywania błędów",
          "Do zmiany przeglądarki losowo",
          "Do usuwania raportów"
        ],
        "correctAnswer": 0,
        "explanation": "Tagi pozwalają uruchamiać smoke, regression, critical czy slow w odpowiednich pipeline’ach."
      },
      {
        "id": "q5-1-5",
        "question": "Co jest antywzorcem w hooks?",
        "options": [
          "Ukrywanie w beforeEach złożonego flow, którego znaczenie nie jest widoczne w teście",
          "Krótki setup wspólny",
          "Cleanup zasobu",
          "Czytelny test.step"
        ],
        "correctAnswer": 0,
        "explanation": "Zbyt rozbudowane hooki utrudniają zrozumienie scenariusza."
      },
      {
        "id": "q5-1-6",
        "question": "Kiedy użyć sharding?",
        "options": [
          "Gdy suite jest duża i chcemy podzielić ją między maszyny CI",
          "Dla jednego testu lokalnego",
          "Zamiast asercji",
          "Do mockowania API"
        ],
        "correctAnswer": 0,
        "explanation": "Sharding skaluje wykonanie testów w wielu procesach/maszynach."
      },
      {
        "id": "q5-1-7",
        "question": "Co powinien zawierać dobry raport testu?",
        "options": [
          "Kroki, artefakty, adnotacje i czytelny błąd",
          "Tylko nazwę pliku",
          "Brak trace",
          "Same logi npm"
        ],
        "correctAnswer": 0,
        "explanation": "Raport powinien skracać czas diagnozy."
      },
      {
        "id": "q5-1-8",
        "question": "Najważniejsza zasada lekcji „Playwright Test Runner” to:",
        "options": [
          "Organizacja wykonania testów jest elementem strategii jakości",
          "Runner nie wymaga konfiguracji",
          "Równoległość zawsze jest bezpieczna",
          "Tagi są zbędne"
        ],
        "correctAnswer": 0,
        "explanation": "Sposób uruchamiania testów wpływa na szybkość, stabilność i zaufanie do wyników."
      }
    ],
    "references": [
      {
        "title": "Playwright Test Runner",
        "url": "https://playwright.dev/docs/test-intro",
        "description": "Oficjalny przewodnik po runnerze Playwright Test."
      },
      {
        "title": "Playwright Fixtures",
        "url": "https://playwright.dev/docs/test-fixtures",
        "description": "Dokumentacja fixtures i dependency injection w Playwright."
      },
      {
        "title": "Playwright Parallelism",
        "url": "https://playwright.dev/docs/test-parallel",
        "description": "Równoległość, workers, sharding i tryby wykonywania testów."
      },
      {
        "title": "Playwright Annotations",
        "url": "https://playwright.dev/docs/test-annotations",
        "description": "Tagi, adnotacje, skip, fixme, slow i metadane testów."
      }
    ],
    "tipsAndTricks": [
      "Runner jest częścią architektury testów: organizuje izolację, równoległość, retry, raportowanie i konfigurację.",
      "Fixtures powinny ukrywać przygotowanie kontekstu, ale nie powinny ukrywać sensu scenariusza.",
      "Równoległość przyspiesza suite tylko wtedy, gdy dane i środowisko są naprawdę izolowane.",
      "Tagi i adnotacje są kontraktem z CI — projektuj je tak, aby pipeline mógł podejmować decyzje."
    ],
    "commonMistakes": [
      {
        "mistake": "Nadmierne używanie beforeEach do wszystkiego",
        "solution": "Przygotowanie powtarzalnego kontekstu przenieś do fixtures, a w hookach zostaw tylko logikę wspólną dla suite."
      },
      {
        "mistake": "Fixture robi zbyt wiele",
        "solution": "Fixture powinien mieć jedną odpowiedzialność i czytelną nazwę domenową."
      },
      {
        "mistake": "Równoległość bez izolacji danych",
        "solution": "Używaj unikalnych danych per test, osobnych kont, tenantów lub cleanupu po run_id."
      },
      {
        "mistake": "Tagi bez strategii",
        "solution": "Zdefiniuj znaczenie @smoke, @regression, @slow, @critical i powiąż je z pipeline."
      }
    ]
  }
};
