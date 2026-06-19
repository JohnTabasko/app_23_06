import type { Lesson } from "../../../renderer/types";

export const lesson19_4: Lesson = {
  "id": "19.4",
  "moduleId": 19,
  "title": "Backend integration testing",
  "duration": "135 min",
  "description": "Testy endpointów, uruchamianie aplikacji w testach, Supertest, baza testowa, transakcje, migracje i izolacja danych.",
  "order": 4,
  "difficulty": "intermediate",
  "tags": [
    "backend",
    "integration-testing",
    "supertest",
    "database",
    "transactions",
    "api"
  ],
  "content": {
    "objective": "Po ukończeniu lekcji potrafisz zaprojektować test integracyjny backendu, który uruchamia realne warstwy aplikacji, kontroluje bazę danych i daje większe zaufanie niż test jednostkowy z mockami.",
    "theory": "# Backend integration testing\n\n## 1. Dlaczego testy integracyjne backendu są potrzebne?\n\nTest jednostkowy mówi, że pojedyncza reguła działa. Test E2E mówi, że użytkownik może przejść przez system. Pomiędzy nimi znajduje się ogromny obszar: endpointy, serwisy, baza danych, transakcje, middleware, walidacja, autoryzacja i konfiguracja. Test integracyjny backendu sprawdza właśnie tę współpracę.\n\nTo jeden z najcenniejszych poziomów testów full stack. Jest zwykle szybszy i stabilniejszy niż E2E, a jednocześnie bardziej realistyczny niż unit z mockami.\n\n## 2. Co powinno być prawdziwe, a co kontrolowane?\n\nW teście integracyjnym warto uruchomić prawdziwy kod aplikacji: routing, walidację, serwisy, repozytoria i bazę testową. Zależności zewnętrzne, takie jak płatności, SMS albo e-mail, można zastąpić adapterem testowym, sandboxem lub fake.\n\nCelem jest sprawdzenie integracji wewnątrz systemu, nie wykonywanie kosztownych operacji w świecie zewnętrznym.\n\n## 3. Baza testowa i izolacja danych\n\nNajwiększym wyzwaniem jest stan. Testy integracyjne muszą być niezależne od kolejności i powtarzalne. Popularne strategie:\n\n- osobna baza dla testów;\n- migracje uruchamiane przed suite;\n- seed minimalnych danych;\n- transakcja rollback po teście;\n- unikalny `runId` w danych;\n- czyszczenie tabel po teście.\n\nNajważniejsze: test nie może zakładać, że poprzedni test zostawił dane w konkretnym stanie.\n\n## 4. Testowanie endpointów\n\nTest endpointu powinien obejmować więcej niż status 200. Warto sprawdzić:\n\n- status odpowiedzi;\n- strukturę body;\n- walidację błędnych danych;\n- autoryzację;\n- efekt w bazie;\n- zdarzenie lub audyt, jeśli jest częścią kontraktu;\n- idempotencję, jeśli endpoint może być ponawiany.\n\n## 5. Case study: tworzenie zamówienia\n\nEndpoint `POST /orders` przyjmuje koszyk i tworzy zamówienie. Test integracyjny powinien wysłać request, sprawdzić odpowiedź, a następnie odczytać bazę i potwierdzić, że zamówienie oraz pozycje zostały zapisane spójnie. Nie trzeba uruchamiać przeglądarki. Nie trzeba też mockować repozytorium — właśnie baza jest tutaj kluczową granicą integracji.\n\n## 6. Podsumowanie\n\nTesty integracyjne backendu są kręgosłupem zaufania do usług. Łączą realizm z rozsądnym kosztem i pozwalają wykrywać błędy, których unit nie zobaczy, a E2E zdiagnozuje zbyt późno. Dla full stack testera to poziom obowiązkowy.\n\n## Pytania kontrolne\n\n1. Czym test integracyjny backendu różni się od unit testu?\n2. Jak zapewnić izolację danych w bazie testowej?\n3. Co poza statusem HTTP warto sprawdzać w endpointach?\n4. Które zależności zewnętrzne warto zastąpić fake lub sandboxem?\n5. Dlaczego test integracyjny może zastąpić część E2E?\n",
    "codeExamples": [
      "import request from 'supertest';\nimport { expect, it } from 'vitest';\nimport { createApp } from '../src/app';\nimport { db } from '../src/db';\n\nit('creates order and persists order items', async () => {\n  const app = createApp();\n  const runId = `it-${Date.now()}`;\n\n  const response = await request(app)\n    .post('/api/orders')\n    .send({ externalId: runId, items: [{ sku: 'SKU-1', quantity: 2 }] })\n    .expect(201);\n\n  expect(response.body).toMatchObject({ status: 'new' });\n\n  const order = await db.order.findByExternalId(runId);\n  expect(order.items).toHaveLength(1);\n  expect(order.items[0]).toMatchObject({ sku: 'SKU-1', quantity: 2 });\n});\n",
      "// Strategia transakcyjna — pseudokod.\nbeforeEach(async () => {\n  await db.beginTransaction();\n});\n\nafterEach(async () => {\n  await db.rollback();\n});\n\n// Każdy test widzi czysty stan, a dane nie przeciekają do kolejnych przypadków.\n"
    ],
    "exercises": [
      {
        "id": "ex-19-4-1",
        "title": "Endpoint create order",
        "description": "Napisz test integracyjny POST /orders sprawdzający response i zapis w bazie."
      },
      {
        "id": "ex-19-4-2",
        "title": "Autoryzacja",
        "description": "Dodaj test 401/403 dla endpointu wymagającego roli admina."
      },
      {
        "id": "ex-19-4-3",
        "title": "Walidacja błędów",
        "description": "Sprawdź response 400 i strukturę błędu dla niepoprawnego body."
      },
      {
        "id": "ex-19-4-4",
        "title": "Izolacja danych",
        "description": "Wybierz strategię izolacji danych dla testów równoległych i uzasadnij decyzję."
      },
      {
        "id": "ex-19-4-5",
        "title": "Migracje testowe",
        "description": "Opisz, kiedy uruchamiać migracje i seed w pipeline testów integracyjnych."
      },
      {
        "id": "ex-19-4-6",
        "title": "Redukcja E2E",
        "description": "Wskaż trzy scenariusze E2E, które można zastąpić testami backend integration."
      }
    ],
    "quiz": [
      {
        "id": "q19-4-1",
        "question": "Co sprawdza test integracyjny backendu?",
        "options": [
          "Współpracę realnych warstw aplikacji",
          "Tylko prywatną funkcję",
          "Wyłącznie CSS",
          "Manualną eksplorację"
        ],
        "correctAnswer": 0,
        "explanation": "Test integracyjny uruchamia kilka komponentów razem."
      },
      {
        "id": "q19-4-2",
        "question": "Co jest częstym problemem testów integracyjnych?",
        "options": [
          "Stan bazy i izolacja danych",
          "Brak możliwości asercji",
          "Brak HTTP",
          "Niemożność uruchomienia w CI"
        ],
        "correctAnswer": 0,
        "explanation": "Stan musi być kontrolowany, aby testy były powtarzalne."
      },
      {
        "id": "q19-4-3",
        "question": "Co warto sprawdzić poza statusem 201?",
        "options": [
          "Body i efekt w bazie",
          "Kolor terminala",
          "Nazwę IDE",
          "Losowy timeout"
        ],
        "correctAnswer": 0,
        "explanation": "Status nie wystarcza do potwierdzenia zachowania."
      },
      {
        "id": "q19-4-4",
        "question": "Która zależność może zostać zastąpiona sandboxem?",
        "options": [
          "Bramka płatnicza",
          "Walidacja lokalna stringa",
          "Typ TypeScript",
          "Matcher Vitest"
        ],
        "correctAnswer": 0,
        "explanation": "Zewnętrzne usługi warto kontrolować w testach."
      },
      {
        "id": "q19-4-5",
        "question": "Dlaczego test backend integration bywa lepszy niż E2E?",
        "options": [
          "Jest szybszy i precyzyjniej diagnozuje warstwę backendu",
          "Zawsze zastępuje UI",
          "Nie wymaga asercji",
          "Nie potrzebuje danych"
        ],
        "correctAnswer": 0,
        "explanation": "Daje realizm backendu bez kosztu przeglądarki."
      },
      {
        "id": "q19-4-6",
        "question": "Co oznacza rollback po teście?",
        "options": [
          "Wycofanie zmian w bazie po zakończeniu testu",
          "Usunięcie repozytorium",
          "Reset przeglądarki",
          "Zmianę branchy"
        ],
        "correctAnswer": 0,
        "explanation": "Rollback pomaga utrzymać izolację danych."
      },
      {
        "id": "q19-4-7",
        "question": "Kiedy użyć unikalnego runId?",
        "options": [
          "Gdy testy mogą działać równolegle i tworzyć dane",
          "Tylko w CSS",
          "Nigdy",
          "Zamiast asercji"
        ],
        "correctAnswer": 0,
        "explanation": "runId pomaga odróżnić dane konkretnego uruchomienia."
      },
      {
        "id": "q19-4-8",
        "question": "Co jest antywzorcem?",
        "options": [
          "Test zależny od danych zostawionych przez poprzedni test",
          "Osobna baza testowa",
          "Asercja efektu w DB",
          "Walidacja błędu 400"
        ],
        "correctAnswer": 0,
        "explanation": "Zależność od kolejności niszczy powtarzalność testów."
      }
    ],
    "references": [
      {
        "title": "Vitest Guide",
        "url": "https://vitest.dev/guide/",
        "description": "Dokumentacja nowoczesnego runnera testów jednostkowych dla ekosystemu Vite."
      },
      {
        "title": "Jest Documentation",
        "url": "https://jestjs.io/docs/getting-started",
        "description": "Klasyczne narzędzie testowe, którego pojęcia są nadal powszechne w projektach JavaScript/TypeScript."
      },
      {
        "title": "Testing Library Documentation",
        "url": "https://testing-library.com/docs/",
        "description": "Podejście do testowania komponentów przez zachowanie użytkownika, a nie szczegóły implementacji."
      },
      {
        "title": "Martin Fowler - Test Double",
        "url": "https://martinfowler.com/bliki/TestDouble.html",
        "description": "Klasyczny opis dublerów testowych: dummy, fake, stub, spy i mock."
      }
    ],
    "tipsAndTricks": [
      "Test integracyjny powinien uruchamiać prawdziwą ścieżkę aplikacji, ale kontrolować świat zewnętrzny.",
      "Status HTTP to początek, nie koniec asercji.",
      "Izolacja danych jest warunkiem równoległości.",
      "Jeżeli E2E pada na backendzie, rozważ przeniesienie części kontroli do integration testu."
    ],
    "commonMistakes": [
      {
        "mistake": "Współdzielony stan testów",
        "solution": "Użyj transakcji, cleanupu albo unikalnych danych."
      },
      {
        "mistake": "Sprawdzanie tylko statusu",
        "solution": "Dodaj body, bazę, audyt albo zdarzenie."
      },
      {
        "mistake": "Prawdziwe usługi zewnętrzne w każdym teście",
        "solution": "Użyj sandboxa, fake lub kontraktu."
      },
      {
        "mistake": "Brak migracji w CI",
        "solution": "Uruchamiaj migracje testowe przed suite i wykrywaj drift schematu."
      }
    ]
  }
};
