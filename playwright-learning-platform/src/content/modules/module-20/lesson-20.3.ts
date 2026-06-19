import type { Lesson } from "../../../renderer/types";

export const lesson20_3: Lesson = {
  "id": "20.3",
  "moduleId": 20,
  "title": "Transakcje, izolacja i race conditions",
  "duration": "135 min",
  "description": "ACID, poziomy izolacji, rollback, deadlocki, concurrent updates, lost update i testowanie spójności procesów równoległych.",
  "order": 3,
  "difficulty": "advanced",
  "tags": [
    "transactions",
    "acid",
    "isolation",
    "race-condition",
    "deadlock",
    "concurrency"
  ],
  "content": {
    "objective": "Po ukończeniu lekcji rozumiesz podstawy transakcji i izolacji, potrafisz rozpoznać typowe problemy współbieżności oraz zaprojektować testy wykrywające lost update, duplikaty i niespójny stan procesu.",
    "theory": "# Transakcje, izolacja i race conditions\n\n## 1. Dlaczego współbieżność jest trudna?\n\nAplikacja działa poprawnie dla jednego użytkownika, ale produkcja rzadko jest jednoosobowa. Dwa żądania mogą równocześnie zarezerwować ostatnią sztukę produktu, dwie płatności mogą zostać ponowione, a dwa procesy mogą próbować zmienić ten sam rekord. Współbieżność ujawnia błędy, których nie widać w prostym happy path.\n\n## 2. ACID\n\nTransakcja jest jednostką pracy w bazie. Klasyczne właściwości ACID oznaczają:\n\n- **Atomicity** — całość albo nic;\n- **Consistency** — transakcja prowadzi bazę z jednego poprawnego stanu do drugiego;\n- **Isolation** — równoległe transakcje nie powinny niekontrolowanie sobie przeszkadzać;\n- **Durability** — zatwierdzone dane pozostają zapisane.\n\nTester nie musi być administratorem bazy, ale powinien rozumieć, jakie ryzyka wynikają z naruszenia tych właściwości.\n\n## 3. Poziomy izolacji\n\nBazy oferują różne poziomy izolacji. Niższa izolacja może być szybsza, ale pozwala na zjawiska takie jak dirty read, non-repeatable read czy phantom read. Wyższa izolacja zwiększa bezpieczeństwo, ale może zmniejszać przepustowość i powodować konflikty.\n\nW testach najważniejsze jest zrozumienie, czy wymaganie biznesowe dopuszcza chwilową niespójność. System raportowy może tolerować opóźnienie, ale płatności i stany magazynowe zwykle wymagają silniejszej kontroli.\n\n## 4. Lost update i idempotencja\n\nLost update występuje, gdy dwa procesy odczytują ten sam stan, oba obliczają nową wartość i jeden zapis nadpisuje drugi. Przykład: dwa równoległe żądania zmniejszają stan magazynu z 1 do 0, ale oba kończą się sukcesem.\n\nIdempotencja oznacza, że ponowienie tej samej operacji nie powoduje podwójnego skutku. Jest krytyczna w płatnościach, webhookach i integracjach zewnętrznych.\n\n## 5. Deadlocki\n\nDeadlock pojawia się, gdy dwie transakcje czekają na zasoby zablokowane przez siebie nawzajem. Bazy zwykle wykrywają deadlock i przerywają jedną transakcję, ale aplikacja musi umieć zareagować: ponowić operację, zwrócić czytelny błąd albo zapisać zdarzenie diagnostyczne.\n\n## 6. Jak testować współbieżność?\n\nTesty współbieżności są trudne, bo błędy mogą być probabilistyczne. Pomagają:\n\n- równoległe żądania przez `Promise.all`;\n- powtarzanie scenariusza wiele razy;\n- kontrolowane bariery synchronizacji w testowym środowisku;\n- asercje na końcowy stan bazy;\n- metryki i logi konfliktów.\n\n## 7. Case study: ostatnia sztuka produktu\n\nSklep ma jeden egzemplarz produktu. Dwóch użytkowników próbuje kupić go jednocześnie. Poprawny system powinien dopuścić tylko jedno zamówienie albo jedno potwierdzenie rezerwacji. Test nie powinien sprawdzać wyłącznie statusów HTTP; musi sprawdzić końcowy stan magazynu, liczbę zamówień i ewentualne wpisy odrzuconych rezerwacji.\n\n## 8. Podsumowanie\n\nTransakcje są mechanizmem ochrony spójności, ale nie zwalniają zespołu z projektowania scenariuszy współbieżnych. Full stack tester powinien umieć zapytać: co się stanie, jeśli ta operacja zostanie wykonana dwa razy, równolegle albo po częściowej awarii?\n\n## Pytania kontrolne\n\n1. Co oznacza atomicity?\n2. Czym jest lost update?\n3. Dlaczego idempotencja jest ważna w płatnościach?\n4. Jak testować zakup ostatniej sztuki produktu?\n5. Jakie sygnały diagnostyczne pomagają przy deadlockach?\n",
    "codeExamples": [
      "import { expect, test } from '@playwright/test';\n\ntest('only one user can reserve the last item', async ({ request }) => {\n  const productId = await createProduct({ stock: 1 });\n\n  const [first, second] = await Promise.all([\n    request.post('/api/reservations', { data: { productId, idempotencyKey: 'r-1' } }),\n    request.post('/api/reservations', { data: { productId, idempotencyKey: 'r-2' } }),\n  ]);\n\n  const statuses = [first.status(), second.status()].sort();\n  expect(statuses).toEqual([201, 409]);\n\n  const stock = await readStockFromDb(productId);\n  expect(stock).toBe(0);\n});\n",
      "-- Ochrona przed lost update przez warunkowy UPDATE.\nUPDATE products\nSET stock = stock - 1\nWHERE id = :product_id\n  AND stock > 0;\n\n-- Test powinien sprawdzić liczbę zmienionych wierszy.\n"
    ],
    "exercises": [
      {
        "id": "ex-20-3-1",
        "title": "Ostatnia sztuka",
        "description": "Zaprojektuj test równoległej rezerwacji produktu ze stanem magazynu 1."
      },
      {
        "id": "ex-20-3-2",
        "title": "Idempotency key",
        "description": "Sprawdź, że ponowienie płatności z tym samym kluczem nie tworzy drugiej transakcji."
      },
      {
        "id": "ex-20-3-3",
        "title": "Lost update",
        "description": "Opisz scenariusz, w którym dwa równoległe zapisy mogłyby nadpisać wynik."
      },
      {
        "id": "ex-20-3-4",
        "title": "Rollback",
        "description": "Napisz pseudokod testu, który po błędzie w połowie procesu potwierdza rollback."
      },
      {
        "id": "ex-20-3-5",
        "title": "Deadlock diagnostics",
        "description": "Wskaż logi i metryki potrzebne do analizy deadlocka."
      },
      {
        "id": "ex-20-3-6",
        "title": "Poziom izolacji",
        "description": "Dla procesu raportowego i płatności zaproponuj wymagania izolacji i uzasadnij różnice."
      }
    ],
    "quiz": [
      {
        "id": "q20-3-1",
        "question": "Co oznacza atomicity?",
        "options": [
          "Transakcja wykonuje się w całości albo wcale",
          "Zapytanie jest szybkie",
          "Tabela ma indeks",
          "Użytkownik ma rolę admina"
        ],
        "correctAnswer": 0,
        "explanation": "Atomicity chroni przed częściowym zapisem procesu."
      },
      {
        "id": "q20-3-2",
        "question": "Czym jest lost update?",
        "options": [
          "Nadpisaniem zmiany przez równoległy zapis",
          "Brakiem CSS",
          "Usunięciem testu",
          "Typem mocka"
        ],
        "correctAnswer": 0,
        "explanation": "Dwa procesy mogą zapisać wynik oparty na starym odczycie."
      },
      {
        "id": "q20-3-3",
        "question": "Co oznacza idempotencja?",
        "options": [
          "Ponowienie operacji nie powoduje podwójnego skutku",
          "Operacja zawsze jest wolna",
          "Brak transakcji",
          "Dowolny status HTTP"
        ],
        "correctAnswer": 0,
        "explanation": "Idempotencja chroni przed skutkami retry i duplikatów."
      },
      {
        "id": "q20-3-4",
        "question": "Jak testować współbieżność?",
        "options": [
          "Równoległe żądania i asercja końcowego stanu",
          "Tylko screenshot",
          "SELECT bez WHERE",
          "Jedno kliknięcie lokalnie"
        ],
        "correctAnswer": 0,
        "explanation": "Liczy się końcowa spójność po równoległych operacjach."
      },
      {
        "id": "q20-3-5",
        "question": "Czym jest deadlock?",
        "options": [
          "Wzajemne oczekiwanie transakcji na zablokowane zasoby",
          "Błąd literówki",
          "Brak indeksu CSS",
          "Test manualny"
        ],
        "correctAnswer": 0,
        "explanation": "Deadlock wymaga obsługi i diagnostyki w aplikacji."
      },
      {
        "id": "q20-3-6",
        "question": "Co sprawdzić przy zakupie ostatniej sztuki?",
        "options": [
          "Liczbę udanych rezerwacji i końcowy stock",
          "Tylko tekst przycisku",
          "Wyłącznie status pierwszego requestu",
          "Nic w bazie"
        ],
        "correctAnswer": 0,
        "explanation": "Statusy HTTP i stan bazy muszą być spójne."
      },
      {
        "id": "q20-3-7",
        "question": "Co pomaga przy testach probabilistycznych?",
        "options": [
          "Powtórzenia, równoległość i końcowe asercje stanu",
          "Brak asercji",
          "Losowy sleep",
          "Usunięcie logów"
        ],
        "correctAnswer": 0,
        "explanation": "Błędy współbieżności mogą wymagać wielu prób i dobrej obserwowalności."
      },
      {
        "id": "q20-3-8",
        "question": "Dlaczego poziom izolacji jest kompromisem?",
        "options": [
          "Wpływa na spójność i wydajność",
          "Dotyczy tylko UI",
          "Zastępuje indeksy",
          "Nie wpływa na system"
        ],
        "correctAnswer": 0,
        "explanation": "Silniejsza izolacja zwiększa bezpieczeństwo, ale może kosztować przepustowość."
      }
    ],
    "references": [
      {
        "title": "PostgreSQL Documentation",
        "url": "https://www.postgresql.org/docs/",
        "description": "Dokumentacja jednej z najpopularniejszych relacyjnych baz danych."
      },
      {
        "title": "SQLite Documentation",
        "url": "https://www.sqlite.org/docs.html",
        "description": "Przystępne źródło wiedzy o SQL, transakcjach i działaniu lekkiej bazy relacyjnej."
      },
      {
        "title": "Use The Index, Luke",
        "url": "https://use-the-index-luke.com/",
        "description": "Praktyczny przewodnik po indeksach i wydajności zapytań SQL."
      },
      {
        "title": "Martin Fowler - Evolutionary Database Design",
        "url": "https://martinfowler.com/articles/evodb.html",
        "description": "Klasyczny tekst o migracjach i ewolucji schematu bazy danych."
      }
    ],
    "tipsAndTricks": [
      "Współbieżność testuj na końcowym stanie, nie tylko na statusach odpowiedzi.",
      "Idempotency key powinien pojawić się w testach płatności i webhooków.",
      "Deadlock bez logów jest koszmarem diagnostycznym — dodaj correlation ID.",
      "Warunkowy UPDATE często jest prostszą ochroną niż skomplikowana logika aplikacji."
    ],
    "commonMistakes": [
      {
        "mistake": "Testowanie współbieżności jednym requestem",
        "solution": "Użyj równoległych operacji i sprawdź stan końcowy."
      },
      {
        "mistake": "Brak idempotencji",
        "solution": "Dodaj klucze idempotencji i testy ponowienia."
      },
      {
        "mistake": "Ignorowanie rollbacku",
        "solution": "Sprawdzaj, że częściowy błąd nie zostawia połowicznego stanu."
      },
      {
        "mistake": "Brak diagnostyki deadlocków",
        "solution": "Loguj transakcje, correlation ID i konflikty blokad."
      }
    ]
  }
};
