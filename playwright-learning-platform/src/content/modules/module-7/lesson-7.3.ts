import type { Lesson } from '../../../renderer/types';

export const lesson7_3: Lesson = {
  "id": "7.3",
  "moduleId": 7,
  "title": "Dynamiczne generowanie danych testowych",
  "duration": "105 min",
  "description": "Faker.js, seed, localization, custom generators, bulk data i kontrola losowości.",
  "order": 3,
  "difficulty": "intermediate",
  "tags": [
    "test-data",
    "data-management",
    "fixtures",
    "builders"
  ],
  "content": {
    "objective": "Po ukończeniu lekcji potrafisz zaprojektować i utrzymywać dane testowe dla tematu „Dynamiczne generowanie danych testowych”, z uwzględnieniem izolacji, powtarzalności, prywatności i cleanupu.",
    "theory": "# Dynamiczne generowanie danych testowych\n\n## 1. Realistyczne dane bez produkcji\n\nGeneratory takie jak Faker pozwalają tworzyć dane przypominające prawdziwe: nazwiska, adresy, produkty, numery, daty. Dzięki temu testy lepiej odzwierciedlają rzeczywistość, bez kopiowania danych produkcyjnych.\n\n## 2. Losowość kontrolowana\n\nLosowość bez kontroli utrudnia reprodukcję błędów. Jeśli test padł na losowo wygenerowanym nazwisku, musisz wiedzieć, jakie to było nazwisko. Używaj seed albo zapisuj dane w raporcie.\n\n## 3. Lokalizacja\n\nDane polskie mają specyfikę: znaki diakrytyczne, NIP, PESEL, kody pocztowe, formaty dat. Testy aplikacji działającej w Polsce powinny uwzględniać takie dane.\n\n## 4. Custom generators\n\nDla domeny warto tworzyć własne generatory: poprawny NIP testowy, SKU produktu, numer zamówienia, tenant, idempotency key.\n\n## 5. Podsumowanie\n\nFaker jest narzędziem realizmu, ale wymaga kontroli. Dane dynamiczne muszą być powtarzalne, diagnostyczne i zgodne z prywatnością.\n",
    "codeExamples": [
      "import { fakerPL as faker } from '@faker-js/faker';\n\nfaker.seed(123);\n\nconst user = {\n  email: faker.internet.email().toLowerCase(),\n  firstName: faker.person.firstName(),\n  lastName: faker.person.lastName(),\n  city: faker.location.city(),\n};\n",
      "function generateSku(prefix = 'QA') {\n  return `${prefix}-${Date.now()}-${faker.string.alphanumeric(6).toUpperCase()}`;\n}\n"
    ],
    "exercises": [
      {
        "id": "ex-7-3-1",
        "title": "Strategia danych",
        "description": "Dla tematu „Dynamiczne generowanie danych testowych” wybierz strategię danych i uzasadnij ją przez ryzyko, koszt i powtarzalność."
      },
      {
        "id": "ex-7-3-2",
        "title": "Builder lub factory",
        "description": "Zaprojektuj builder/factory dla użytkownika, produktu albo zamówienia."
      },
      {
        "id": "ex-7-3-3",
        "title": "Cleanup",
        "description": "Opisz, jak usuniesz lub odizolujesz dane po teście równoległym."
      },
      {
        "id": "ex-7-3-4",
        "title": "Scenariusz negatywny",
        "description": "Przygotuj dane niepoprawne lub brzegowe i sprawdź odpowiedni błąd systemu."
      },
      {
        "id": "ex-7-3-5",
        "title": "Prywatność",
        "description": "Wskaż, które dane są wrażliwe i jak je zastąpić danymi syntetycznymi."
      },
      {
        "id": "ex-7-3-6",
        "title": "Walidacja danych",
        "description": "Dodaj walidację schematu lub typu dla danych testowych używanych w scenariuszu."
      }
    ],
    "quiz": [
      {
        "id": "q7-3-1",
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
        "id": "q7-3-2",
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
        "id": "q7-3-3",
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
        "id": "q7-3-4",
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
        "id": "q7-3-5",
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
        "id": "q7-3-6",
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
        "id": "q7-3-7",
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
        "id": "q7-3-8",
        "question": "Najważniejsza zasada lekcji „Dynamiczne generowanie danych testowych” to:",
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
