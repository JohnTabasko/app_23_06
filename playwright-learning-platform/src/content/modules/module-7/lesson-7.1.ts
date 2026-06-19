import type { Lesson } from '../../../renderer/types';

export const lesson7_1: Lesson = {
  "id": "7.1",
  "moduleId": 7,
  "title": "Strategie danych testowych",
  "duration": "105 min",
  "description": "Hard-coded data, JSON fixtures, factory, builder, Faker.js, API setup, DB seed i wybór strategii według ryzyka.",
  "order": 1,
  "difficulty": "intermediate",
  "tags": [
    "test-data",
    "data-management",
    "fixtures",
    "builders"
  ],
  "content": {
    "objective": "Po ukończeniu lekcji potrafisz zaprojektować i utrzymywać dane testowe dla tematu „Strategie danych testowych”, z uwzględnieniem izolacji, powtarzalności, prywatności i cleanupu.",
    "theory": "# Strategie danych testowych\n\n## 1. Dane jako część testu\n\nDane testowe nie są dodatkiem do testu. Są jednym z jego najważniejszych elementów. Ten sam scenariusz może być stabilny lub flaky wyłącznie z powodu sposobu przygotowania danych. Jeżeli test zależy od konta współdzielonego przez cały zespół, od starych rekordów w bazie albo od losowych wartości bez zapisu kontekstu, wynik przestaje być wiarygodny.\n\n## 2. Główne strategie\n\nNajprostsza strategia to dane wpisane bezpośrednio w teście. Jest dobra dla krótkich przykładów, ale źle skaluje się w większym projekcie. JSON fixtures są czytelne dla statycznych danych referencyjnych. Factory i builder sprawdzają się przy obiektach z wieloma polami. API setup jest bliski realnemu systemowi, a DB seed daje szybkość i kontrolę, ale wymaga znajomości schematu.\n\n## 3. Kryteria wyboru\n\nWybierając strategię, pytaj: czy dane muszą być unikalne, czy wymagają cleanupu, czy mają reprezentować prawdziwy proces, czy są wrażliwe, czy testy będą równoległe, czy dane mają być czytelne w raporcie.\n\n## 4. Powtarzalność kontra realizm\n\nDane realistyczne nie muszą być produkcyjne. Możemy tworzyć dane syntetyczne, które mają podobny kształt i rozkład, ale nie naruszają prywatności. Realizm bez kontroli jest niebezpieczny; kontrola bez realizmu może ukrywać błędy.\n\n## 5. Podsumowanie\n\nStrategia danych testowych powinna wynikać z ryzyka i poziomu testu. Nie ma jednej najlepszej metody. Profesjonalny framework zwykle łączy kilka strategii.\n",
    "codeExamples": [
      "type DataStrategy = 'inline' | 'json-fixture' | 'factory' | 'builder' | 'api-setup' | 'db-seed';\n\ntype TestDataDecision = {\n  scenario: string;\n  strategy: DataStrategy;\n  reason: string;\n};\n\nconst decisions: TestDataDecision[] = [\n  { scenario: 'login smoke', strategy: 'json-fixture', reason: 'stałe konto techniczne' },\n  { scenario: 'checkout', strategy: 'api-setup', reason: 'realistyczny produkt i koszyk' },\n  { scenario: 'walidacja formularza', strategy: 'builder', reason: 'wiele wariantów danych' },\n];\n",
      "// runId jako wspólny identyfikator danych i diagnostyki\nconst runId = `e2e-${Date.now()}`;\nconst email = `qa+${runId}@example.test`;\n"
    ],
    "exercises": [
      {
        "id": "ex-7-1-1",
        "title": "Strategia danych",
        "description": "Dla tematu „Strategie danych testowych” wybierz strategię danych i uzasadnij ją przez ryzyko, koszt i powtarzalność."
      },
      {
        "id": "ex-7-1-2",
        "title": "Builder lub factory",
        "description": "Zaprojektuj builder/factory dla użytkownika, produktu albo zamówienia."
      },
      {
        "id": "ex-7-1-3",
        "title": "Cleanup",
        "description": "Opisz, jak usuniesz lub odizolujesz dane po teście równoległym."
      },
      {
        "id": "ex-7-1-4",
        "title": "Scenariusz negatywny",
        "description": "Przygotuj dane niepoprawne lub brzegowe i sprawdź odpowiedni błąd systemu."
      },
      {
        "id": "ex-7-1-5",
        "title": "Prywatność",
        "description": "Wskaż, które dane są wrażliwe i jak je zastąpić danymi syntetycznymi."
      },
      {
        "id": "ex-7-1-6",
        "title": "Walidacja danych",
        "description": "Dodaj walidację schematu lub typu dla danych testowych używanych w scenariuszu."
      }
    ],
    "quiz": [
      {
        "id": "q7-1-1",
        "question": "Jaka cecha danych testowych jest najważniejsza w CI?",
        "options": [
          "Powtarzalność i izolacja",
          "Losowość bez kontroli",
          "Wspólne konto dla wszystkich",
          "Brak cleanupu"
        ],
        "correctAnswer": 0,
        "explanation": "CI uruchamia testy równolegle i często; dane muszą być deterministyczne oraz niezależne."
      },
      {
        "id": "q7-1-2",
        "question": "Po co używać run_id?",
        "options": [
          "Aby powiązać dane z konkretnym przebiegiem testów",
          "Aby ukryć dane",
          "Aby zastąpić asercje",
          "Aby zwiększyć flakiness"
        ],
        "correctAnswer": 0,
        "explanation": "run_id ułatwia filtrowanie, diagnostykę i cleanup danych."
      },
      {
        "id": "q7-1-3",
        "question": "Kiedy builder jest lepszy niż hard-coded object?",
        "options": [
          "Gdy obiekt ma wiele pól, a test chce nadpisać tylko istotne",
          "Nigdy",
          "Tylko w CSS",
          "Gdy nie potrzebujemy typów"
        ],
        "correctAnswer": 0,
        "explanation": "Builder tworzy kompletne, czytelne dane z lokalnymi nadpisaniami."
      },
      {
        "id": "q7-1-4",
        "question": "Co oznacza seed w generatorze danych?",
        "options": [
          "Ustawienie powtarzalnego źródła losowości",
          "Usunięcie danych",
          "Szyfrowanie hasła",
          "Uruchomienie przeglądarki"
        ],
        "correctAnswer": 0,
        "explanation": "Seed pozwala odtworzyć te same dane w kolejnym przebiegu."
      },
      {
        "id": "q7-1-5",
        "question": "Dlaczego dane produkcyjne są ryzykowne w testach?",
        "options": [
          "Mogą zawierać dane osobowe, sekrety i niekontrolowany stan",
          "Zawsze są zbyt małe",
          "Nie da się ich czytać",
          "Zastępują testy"
        ],
        "correctAnswer": 0,
        "explanation": "Dane produkcyjne wymagają anonimizacji i kontroli prawnej oraz technicznej."
      },
      {
        "id": "q7-1-6",
        "question": "Co jest dobrą strategią cleanupu?",
        "options": [
          "Usuwanie zasobów po ID zebranych w teście lub rollback transakcji",
          "DELETE bez WHERE",
          "Ręczne czyszczenie raz w miesiącu",
          "Brak sprzątania"
        ],
        "correctAnswer": 0,
        "explanation": "Cleanup musi być precyzyjny i bezpieczny dla innych testów."
      },
      {
        "id": "q7-1-7",
        "question": "Po co walidować dane testowe schematem?",
        "options": [
          "Aby wykrywać błędy w fixture zanim dotrą do testu",
          "Aby spowolnić pipeline",
          "Aby ukryć wartości",
          "Aby zastąpić API"
        ],
        "correctAnswer": 0,
        "explanation": "Walidacja danych wejściowych skraca diagnozę błędów testowych."
      },
      {
        "id": "q7-1-8",
        "question": "Najważniejsza zasada lekcji „Strategie danych testowych” to:",
        "options": [
          "Dane są częścią architektury testu i muszą być projektowane świadomie",
          "Dane można traktować przypadkowo",
          "Cleanup jest opcjonalny",
          "Produkcja to najlepszy seed"
        ],
        "correctAnswer": 0,
        "explanation": "Test jest wiarygodny tylko wtedy, gdy kontroluje swoje dane."
      }
    ],
    "references": [
      {
        "title": "Playwright Test Fixtures",
        "url": "https://playwright.dev/docs/test-fixtures",
        "description": "Fixtures jako miejsce przygotowania i sprzątania danych testowych."
      },
      {
        "title": "Faker.js Documentation",
        "url": "https://fakerjs.dev/",
        "description": "Generowanie realistycznych i deterministycznych danych testowych."
      },
      {
        "title": "Martin Fowler - Test Data Builders",
        "url": "https://martinfowler.com/bliki/TestDataBuilder.html",
        "description": "Klasyczny opis wzorca Test Data Builder."
      },
      {
        "title": "OWASP - Test Data and Privacy",
        "url": "https://owasp.org/www-project-top-ten/",
        "description": "Kontekst ochrony danych wrażliwych i prywatności w testach."
      }
    ],
    "tipsAndTricks": [
      "Dane testowe powinny być jawne, izolowane i możliwe do posprzątania po przebiegu.",
      "Nie używaj danych produkcyjnych, jeśli nie są zanonimizowane i zgodne z polityką organizacji.",
      "Buildery i factory mają zwiększać czytelność scenariusza, a nie ukrywać ryzyko testowe.",
      "Każdy test tworzący dane powinien mieć strategię cleanupu albo działać w izolowanym środowisku."
    ],
    "commonMistakes": [
      {
        "mistake": "Współdzielone konto testowe dla wielu równoległych testów",
        "solution": "Używaj unikalnych użytkowników, tenantów, run_id albo izolowanych storageState."
      },
      {
        "mistake": "Losowe dane bez seed i bez zapisu kontekstu",
        "solution": "Ustawiaj seed lub zapisuj wygenerowane dane w raporcie testu."
      },
      {
        "mistake": "Brak cleanupu danych tworzonych przez API",
        "solution": "Zbieraj identyfikatory utworzonych zasobów i usuwaj je w afterEach albo fixture."
      },
      {
        "mistake": "Dane testowe zaszyte w wielu testach",
        "solution": "Wydziel buildery, factory i scenariusze danych, aby zmiany były lokalne."
      }
    ]
  }
};
