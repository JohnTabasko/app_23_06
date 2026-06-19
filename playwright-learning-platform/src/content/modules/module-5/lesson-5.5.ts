import type { Lesson } from '../../../renderer/types';

export const lesson5_5: Lesson = {
  "id": "5.5",
  "moduleId": 5,
  "title": "Test Organization i Tagging",
  "duration": "90 min",
  "description": "Struktura, nazewnictwo, tagi, smoke/regression/critical/slow, annotations, ownership i integracja z pipeline CI/CD.",
  "order": 5,
  "difficulty": "intermediate",
  "tags": [
    "tagging",
    "organization",
    "smoke",
    "regression",
    "annotations",
    "ownership"
  ],
  "content": {
    "objective": "Po ukończeniu lekcji potrafisz organizować testy według ryzyka i celu uruchomienia, projektować tagi dla CI oraz dodawać metadane ułatwiające ownership, raportowanie i utrzymanie suite.",
    "theory": "# Test Organization i Tagging\n\n## 1. Organizacja jako narzędzie decyzji\n\nDobra organizacja testów pozwala odpowiedzieć: co uruchomić w PR, co nocą, co przed release, kto jest właścicielem testu i jakie ryzyko pokrywa. Foldery, nazwy i tagi nie są kosmetyką — są interfejsem między testami a procesem dostarczania.\n\n## 2. Tagi\n\nTagi powinny mieć zdefiniowane znaczenie. `@smoke` to krótki zestaw krytycznych kontroli. `@regression` to szersze zabezpieczenie. `@critical` oznacza wysoki wpływ biznesowy. `@slow` powinno uruchamiać się rzadziej albo w osobnym pipeline.\n\n## 3. Annotations i ownership\n\nAdnotacje mogą wskazywać ownera, wymaganie, ticket, ryzyko, komponent. To ułatwia raportowanie i odpowiedzialność. Test bez właściciela szybko staje się osierocony.\n\n## 4. Nazwy testów\n\nNazwa powinna mówić o zachowaniu, nie o implementacji. „użytkownik bez roli admin nie może eksportować danych” jest lepsze niż „test export button disabled”.\n\n## 5. Podsumowanie\n\nTagowanie i organizacja pozwalają zarządzać suite jak produktem. Bez nich pipeline staje się albo zbyt wolny, albo zbyt przypadkowy.\n",
    "codeExamples": [
      "test('gość może złożyć zamówienie @smoke @critical', async ({ page }, testInfo) => {\n  testInfo.annotations.push({ type: 'owner', description: 'team-checkout' });\n  testInfo.annotations.push({ type: 'requirement', description: 'CHECKOUT-001' });\n});\n",
      "# Przykładowe komendy CI\nnpx playwright test --grep @smoke\nnpx playwright test --grep @critical\nnpx playwright test --grep-invert @slow\n"
    ],
    "exercises": [
      {
        "id": "ex-5-5-1",
        "title": "Struktura suite",
        "description": "Dla tematu „Test Organization i Tagging” zaprojektuj strukturę test.describe/testów lub fixture odpowiadającą realnemu modułowi aplikacji."
      },
      {
        "id": "ex-5-5-2",
        "title": "Diagnostyka testInfo",
        "description": "Dodaj test.step, attachment lub annotations tak, aby raport ułatwiał analizę awarii."
      },
      {
        "id": "ex-5-5-3",
        "title": "Izolacja danych",
        "description": "Opisz, jak dane testowe będą izolowane przy równoległym wykonaniu."
      },
      {
        "id": "ex-5-5-4",
        "title": "Konfiguracja CI",
        "description": "Zaproponuj, które testy uruchamiać w PR, nightly i release pipeline."
      },
      {
        "id": "ex-5-5-5",
        "title": "Refaktor organizacji",
        "description": "Przepisz powtarzalny setup z hooków do fixture albo helpera o jednej odpowiedzialności."
      },
      {
        "id": "ex-5-5-6",
        "title": "Review utrzymywalności",
        "description": "Przygotuj checklistę review dla organizacji testów w tym obszarze."
      }
    ],
    "quiz": [
      {
        "id": "q5-5-1",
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
        "id": "q5-5-2",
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
        "id": "q5-5-3",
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
        "id": "q5-5-4",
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
        "id": "q5-5-5",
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
        "id": "q5-5-6",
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
        "id": "q5-5-7",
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
        "id": "q5-5-8",
        "question": "Najważniejsza zasada lekcji „Test Organization i Tagging” to:",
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
