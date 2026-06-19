import type { Lesson } from "../../../renderer/types";

export const lesson20_2: Lesson = {
  "id": "20.2",
  "moduleId": 20,
  "title": "Relacje, constraints i indeksy",
  "duration": "135 min",
  "description": "Primary key, foreign key, unique, not null, check constraints, indeksy i testowanie integralności danych.",
  "order": 2,
  "difficulty": "intermediate",
  "tags": [
    "constraints",
    "indexes",
    "schema",
    "foreign-key",
    "unique",
    "integrity"
  ],
  "content": {
    "objective": "Po ukończeniu lekcji rozumiesz, jak relacje i ograniczenia chronią integralność danych, potrafisz testować constraints oraz wiesz, jak indeksy wpływają na wydajność zapytań i stabilność aplikacji.",
    "theory": "# Relacje, constraints i indeksy\n\n## 1. Schemat bazy jako strażnik reguł\n\nCzęść jakości systemu powinna być zapisana nie tylko w kodzie aplikacji, ale również w schemacie bazy. Ograniczenia takie jak `NOT NULL`, `UNIQUE`, `FOREIGN KEY` i `CHECK` chronią dane przed stanami niemożliwymi lub sprzecznymi. Jeżeli aplikacja ma błąd, baza nadal może odmówić zapisu niepoprawnego rekordu.\n\nTester full stack powinien rozumieć, które reguły należą do aplikacji, a które powinny być zabezpieczone również w bazie. Brak ograniczeń często prowadzi do cichych, kosztownych defektów: zdublowanych użytkowników, pozycji zamówienia bez zamówienia albo płatności bez waluty.\n\n## 2. Klucze główne i obce\n\nPrimary key jednoznacznie identyfikuje rekord. Foreign key opisuje relację między tabelami i zapobiega osieroconym rekordom. Jeżeli `order_items.order_id` wskazuje na nieistniejące zamówienie, system traci spójność.\n\nTestowanie relacji polega nie tylko na potwierdzeniu ścieżki pozytywnej. Warto sprawdzić, czy baza odrzuca próbę zapisu rekordu zależnego bez rekordu nadrzędnego.\n\n## 3. UNIQUE, NOT NULL i CHECK\n\n`UNIQUE` chroni przed duplikatami, np. dwoma kontami z tym samym e-mailem. `NOT NULL` wymusza obecność danych krytycznych. `CHECK` pozwala zapisać prostą regułę, np. `total_gross >= 0` albo `status IN (...)`.\n\nTakie reguły powinny mieć testy migracji lub testy integracyjne. Jeżeli zespół polega tylko na walidacji frontendu, API albo import danych może ominąć regułę.\n\n## 4. Indeksy\n\nIndeks przyspiesza wyszukiwanie, ale nie jest darmowy. Zwiększa koszt zapisu i zajmuje miejsce. W testach wydajnościowych oraz diagnostyce powolnych endpointów warto sprawdzać, czy zapytania filtrujące po często używanych kolumnach mają wsparcie indeksów.\n\nIndeks może być również unikalny, łącząc aspekt wydajności i integralności.\n\n## 5. Case study: multi-tenant SaaS\n\nW systemie multi-tenant każdy rekord powinien należeć do organizacji. Brak `tenant_id`, brak indeksu po `(tenant_id, external_id)` albo brak unikalności w obrębie tenant-a może doprowadzić do wycieku danych lub duplikatów. Tester powinien sprawdzić nie tylko API autoryzacji, ale również schemat bazy i zapytania, które filtrują dane.\n\n## 6. Podsumowanie\n\nConstraints i indeksy są częścią jakości systemu. Chronią dane przed sprzecznością i pomagają utrzymać wydajność. Tester, który rozumie schemat bazy, potrafi wykrywać błędy wcześniej niż użytkownik i diagnozować problemy głębiej niż przez UI.\n\n## Pytania kontrolne\n\n1. Jakie ryzyko ogranicza foreign key?\n2. Kiedy użyć unique constraint?\n3. Dlaczego walidacja tylko w UI nie wystarcza?\n4. Jak indeks wpływa na odczyt i zapis?\n5. Jakie constraints są ważne w systemie multi-tenant?\n",
    "codeExamples": [
      "-- Przykładowe constraints dla zamówień.\nCREATE TABLE orders (\n  id UUID PRIMARY KEY,\n  tenant_id UUID NOT NULL,\n  external_id TEXT NOT NULL,\n  status TEXT NOT NULL CHECK (status IN ('new', 'paid', 'cancelled')),\n  total_gross NUMERIC NOT NULL CHECK (total_gross >= 0),\n  UNIQUE (tenant_id, external_id)\n);\n",
      "-- Diagnostyka indeksów w PostgreSQL.\nEXPLAIN ANALYZE\nSELECT id, status\nFROM orders\nWHERE tenant_id = :tenant_id AND external_id = :external_id;\n"
    ],
    "exercises": [
      {
        "id": "ex-20-2-1",
        "title": "Constraints zamówień",
        "description": "Zaprojektuj constraints dla tabeli orders: status, kwota, waluta, tenant i external_id."
      },
      {
        "id": "ex-20-2-2",
        "title": "Test unique",
        "description": "Napisz test integracyjny potwierdzający, że nie można utworzyć dwóch użytkowników o tym samym e-mailu."
      },
      {
        "id": "ex-20-2-3",
        "title": "Foreign key",
        "description": "Sprawdź, że baza odrzuca order_item wskazujący na nieistniejące zamówienie."
      },
      {
        "id": "ex-20-2-4",
        "title": "Check constraint",
        "description": "Przetestuj, że ujemna kwota płatności jest odrzucana na poziomie bazy."
      },
      {
        "id": "ex-20-2-5",
        "title": "Indeks tenantowy",
        "description": "Zaproponuj indeks dla zapytania pobierającego zamówienie po tenant_id i external_id."
      },
      {
        "id": "ex-20-2-6",
        "title": "Review schematu",
        "description": "Przejrzyj schemat tabeli użytkowników i wskaż brakujące constraints."
      }
    ],
    "quiz": [
      {
        "id": "q20-2-1",
        "question": "Co chroni foreign key?",
        "options": [
          "Spójność relacji między tabelami",
          "Kolor interfejsu",
          "Timeout w Playwright",
          "Format commitów"
        ],
        "correctAnswer": 0,
        "explanation": "FK zapobiega rekordom wskazującym na nieistniejące dane nadrzędne."
      },
      {
        "id": "q20-2-2",
        "question": "Do czego służy UNIQUE?",
        "options": [
          "Do zapobiegania duplikatom w określonych kolumnach",
          "Do sortowania wyników",
          "Do usuwania tabel",
          "Do generowania raportu"
        ],
        "correctAnswer": 0,
        "explanation": "UNIQUE wymusza niepowtarzalność wartości lub kombinacji wartości."
      },
      {
        "id": "q20-2-3",
        "question": "Dlaczego NOT NULL jest ważne?",
        "options": [
          "Wymusza obecność danych krytycznych",
          "Przyspiesza każdy SELECT",
          "Zastępuje backup",
          "Działa tylko w UI"
        ],
        "correctAnswer": 0,
        "explanation": "NOT NULL zapobiega zapisowi niekompletnych rekordów."
      },
      {
        "id": "q20-2-4",
        "question": "Co może sprawdzić CHECK constraint?",
        "options": [
          "Prostą regułę, np. kwota >= 0",
          "Responsywność UI",
          "Działanie Gita",
          "Czas ładowania fontów"
        ],
        "correctAnswer": 0,
        "explanation": "CHECK zapisuje reguły poprawności wartości w schemacie."
      },
      {
        "id": "q20-2-5",
        "question": "Jaki jest koszt indeksu?",
        "options": [
          "Może spowalniać zapisy i zajmuje miejsce",
          "Usuwa constraints",
          "Blokuje SELECT",
          "Nie ma żadnego kosztu"
        ],
        "correctAnswer": 0,
        "explanation": "Indeks przyspiesza odczyty, ale zwiększa koszt utrzymania przy zapisach."
      },
      {
        "id": "q20-2-6",
        "question": "Co jest ważne w multi-tenant SaaS?",
        "options": [
          "Filtrowanie i unikalność w kontekście tenant_id",
          "Brak tenant_id w tabelach",
          "Wspólne dane wszystkich klientów",
          "Wyłącznie testy CSS"
        ],
        "correctAnswer": 0,
        "explanation": "tenant_id pomaga izolować dane organizacji."
      },
      {
        "id": "q20-2-7",
        "question": "Dlaczego constraints warto testować?",
        "options": [
          "Bo są częścią kontraktu danych",
          "Bo zastępują wszystkie testy UI",
          "Bo nie mogą się zepsuć",
          "Bo są widoczne w CSS"
        ],
        "correctAnswer": 0,
        "explanation": "Migracje mogą zmienić lub usunąć constraints, dlatego warto je chronić."
      },
      {
        "id": "q20-2-8",
        "question": "Co pokazuje EXPLAIN ANALYZE?",
        "options": [
          "Plan i koszt wykonania zapytania",
          "Zrzut ekranu",
          "Historię Gita",
          "Wynik testu E2E"
        ],
        "correctAnswer": 0,
        "explanation": "EXPLAIN pomaga diagnozować wydajność zapytań."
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
      "Reguła krytyczna biznesowo często powinna istnieć zarówno w aplikacji, jak i w bazie.",
      "Unique constraint w systemie multi-tenant zwykle dotyczy kombinacji z tenant_id.",
      "Indeks projektuj pod konkretne zapytanie, nie na zapas.",
      "Test constraints jest dobrym zabezpieczeniem przed błędną migracją."
    ],
    "commonMistakes": [
      {
        "mistake": "Walidacja tylko w UI",
        "solution": "Krytyczne reguły zabezpieczaj również w API i bazie."
      },
      {
        "mistake": "Brak tenant_id w unikalności",
        "solution": "Projektuj constraints zgodnie z modelem wielodzierżawnym."
      },
      {
        "mistake": "Indeksy bez analizy zapytań",
        "solution": "Używaj EXPLAIN i rzeczywistych wzorców dostępu."
      },
      {
        "mistake": "Ignorowanie błędów migracji",
        "solution": "Dodaj testy schematu i constraints do pipeline."
      }
    ]
  }
};
