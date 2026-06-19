import type { Lesson } from "../../../renderer/types";

export const lesson20_4: Lesson = {
  "id": "20.4",
  "moduleId": 20,
  "title": "Migracje, seedowanie i cleanup",
  "duration": "135 min",
  "description": "Strategie migracji schematu, seed danych, rollback, fixtures DB, czyszczenie środowiska i testowanie zmian struktury bazy.",
  "order": 4,
  "difficulty": "intermediate",
  "tags": [
    "migrations",
    "seed",
    "cleanup",
    "fixtures",
    "rollback",
    "test-data"
  ],
  "content": {
    "objective": "Po ukończeniu lekcji potrafisz zaplanować bezpieczne migracje bazy, przygotować deterministyczne seedowanie i cleanup danych testowych oraz włączyć kontrolę migracji do pipeline’u jakości.",
    "theory": "# Migracje, seedowanie i cleanup\n\n## 1. Baza danych zmienia się razem z produktem\n\nSchemat bazy nie jest statyczny. Pojawiają się nowe tabele, kolumny, indeksy, constraints i dane słownikowe. Każda taka zmiana może zepsuć aplikację, testy, raporty, integracje albo migrację produkcyjną. Dlatego migracje powinny być traktowane jak kod: wersjonowane, reviewowane, testowane i możliwe do odtworzenia.\n\n## 2. Migracje forward i rollback\n\nMigracja forward wprowadza zmianę. Rollback pozwala ją cofnąć. Nie każdą migrację da się łatwo odwrócić, szczególnie gdy usuwa dane lub zmienia ich znaczenie. W takich przypadkach potrzebny jest plan bezpieczeństwa: backup, migracja wieloetapowa, feature flag albo okres kompatybilności.\n\nTester powinien pytać: co stanie się, jeśli wdrożenie zatrzyma się w połowie? Czy stara wersja aplikacji działa z nowym schematem? Czy nowa wersja działa, gdy migracja jeszcze nie została wykonana?\n\n## 3. Seed danych\n\nSeed to kontrolowany zestaw danych startowych. W testach powinien być minimalny i deterministyczny. Zbyt bogaty seed prowadzi do niejawnych zależności: test przechodzi, bo w bazie przypadkiem istnieje użytkownik admin. Lepsza praktyka to tworzenie danych per test albo per suite, z jasno opisanym celem.\n\n## 4. Cleanup\n\nDane testowe muszą być sprzątane. Strategie:\n\n- rollback transakcji;\n- usuwanie po `run_id`;\n- reset bazy po suite;\n- kontenery efemeryczne;\n- osobny tenant testowy;\n- TTL dla danych testowych.\n\nCleanup powinien być bezpieczny. Zapytanie `DELETE FROM users` bez filtra jest nieakceptowalne w środowisku współdzielonym.\n\n## 5. Testowanie migracji\n\nMigrację warto testować na kopii danych podobnych do produkcyjnych. Minimalny zestaw testów obejmuje:\n\n- migrację pustej bazy;\n- migrację bazy z istniejącymi danymi;\n- zgodność constraints i indeksów;\n- działanie aplikacji po migracji;\n- rollback lub plan awaryjny;\n- czas wykonania dla dużych tabel.\n\n## 6. Case study: dodanie pola tenant_id\n\nZespół dodaje `tenant_id` do tabeli orders. Sama kolumna to za mało. Trzeba uzupełnić dane historyczne, dodać NOT NULL, indeksy, unikalność w kontekście tenant-a i sprawdzić, że wszystkie zapytania filtrują po tenant_id. Testy powinny obejmować migrację istniejących zamówień oraz brak wycieku danych między tenantami.\n\n## 7. Podsumowanie\n\nMigracje i dane testowe są fundamentem stabilnych testów full stack. Bez deterministycznego stanu, bezpiecznego cleanupu i testowania schematu nawet najlepsza automatyzacja będzie krucha. Tester powinien traktować bazę jako aktywną część produktu, a nie czarną skrzynkę.\n\n## Pytania kontrolne\n\n1. Dlaczego migracje powinny być reviewowane jak kod?\n2. Co to jest seed deterministyczny?\n3. Jak sprzątać dane w środowisku współdzielonym?\n4. Jak testować migrację na istniejących danych?\n5. Jakie ryzyka niesie dodanie tenant_id do istniejącej tabeli?\n",
    "codeExamples": [
      "-- Cleanup danych konkretnego przebiegu testów.\nDELETE FROM audit_events WHERE correlation_id = :run_id;\nDELETE FROM order_items WHERE order_id IN (SELECT id FROM orders WHERE external_id = :run_id);\nDELETE FROM orders WHERE external_id = :run_id;\n",
      "-- Migracja wieloetapowa, przykład koncepcyjny.\n-- 1. Dodaj kolumnę nullable.\nALTER TABLE orders ADD COLUMN tenant_id UUID;\n\n-- 2. Uzupełnij dane historyczne.\nUPDATE orders SET tenant_id = customers.tenant_id\nFROM customers\nWHERE customers.id = orders.customer_id;\n\n-- 3. Dopiero po weryfikacji wymuś NOT NULL i indeks.\nALTER TABLE orders ALTER COLUMN tenant_id SET NOT NULL;\nCREATE INDEX idx_orders_tenant_external ON orders (tenant_id, external_id);\n"
    ],
    "exercises": [
      {
        "id": "ex-20-4-1",
        "title": "Plan migracji",
        "description": "Zaprojektuj migrację dodającą tenant_id do istniejącej tabeli orders."
      },
      {
        "id": "ex-20-4-2",
        "title": "Seed minimalny",
        "description": "Przygotuj minimalny zestaw danych startowych dla testów koszyka."
      },
      {
        "id": "ex-20-4-3",
        "title": "Cleanup po run_id",
        "description": "Napisz zapytania usuwające dane testowe powiązane z jednym run_id."
      },
      {
        "id": "ex-20-4-4",
        "title": "Test rollbacku",
        "description": "Opisz, jak sprawdzisz plan awaryjny dla migracji usuwającej kolumnę."
      },
      {
        "id": "ex-20-4-5",
        "title": "Dane produkcyjnie podobne",
        "description": "Wskaż, jakie dane są potrzebne do testu migracji dużej tabeli zamówień."
      },
      {
        "id": "ex-20-4-6",
        "title": "Review migracji",
        "description": "Przygotuj checklistę review dla migracji bazy danych."
      }
    ],
    "quiz": [
      {
        "id": "q20-4-1",
        "question": "Dlaczego migracje są kodem?",
        "options": [
          "Zmieniają zachowanie systemu i muszą być wersjonowane oraz reviewowane",
          "Bo są napisane w HTML",
          "Bo nie wpływają na dane",
          "Bo służą tylko testerom"
        ],
        "correctAnswer": 0,
        "explanation": "Migracja może zepsuć produkcję tak samo jak błąd aplikacji."
      },
      {
        "id": "q20-4-2",
        "question": "Jaki powinien być dobry seed testowy?",
        "options": [
          "Minimalny i deterministyczny",
          "Ogromny i nieopisany",
          "Losowy bez kontroli",
          "Taki sam jak produkcja z danymi osobowymi"
        ],
        "correctAnswer": 0,
        "explanation": "Seed powinien wspierać testy, nie tworzyć ukryte zależności."
      },
      {
        "id": "q20-4-3",
        "question": "Jak bezpiecznie sprzątać dane w środowisku współdzielonym?",
        "options": [
          "Po run_id lub innym jednoznacznym filtrze",
          "DELETE FROM users bez WHERE",
          "Ręcznie raz w miesiącu",
          "Nie sprzątać"
        ],
        "correctAnswer": 0,
        "explanation": "Cleanup musi usuwać wyłącznie dane danego testu."
      },
      {
        "id": "q20-4-4",
        "question": "Co testować przy migracji istniejących danych?",
        "options": [
          "Pustą bazę i bazę z realistycznymi danymi",
          "Tylko nowy UI",
          "Wyłącznie lint",
          "Nic"
        ],
        "correctAnswer": 0,
        "explanation": "Migracja często działa na pustej bazie, a pada na danych historycznych."
      },
      {
        "id": "q20-4-5",
        "question": "Kiedy migracja powinna być wieloetapowa?",
        "options": [
          "Gdy zmiana może złamać kompatybilność lub dotyczy dużych danych",
          "Zawsze dla literówki",
          "Nigdy",
          "Tylko w CSS"
        ],
        "correctAnswer": 0,
        "explanation": "Wieloetapowość zmniejsza ryzyko wdrożenia."
      },
      {
        "id": "q20-4-6",
        "question": "Co jest antywzorcem cleanupu?",
        "options": [
          "Szeroki DELETE bez filtra",
          "Usuwanie po run_id",
          "Rollback transakcji",
          "Kontener efemeryczny"
        ],
        "correctAnswer": 0,
        "explanation": "DELETE bez filtra może zniszczyć cudze dane."
      },
      {
        "id": "q20-4-7",
        "question": "Dlaczego testować czas migracji?",
        "options": [
          "Duże tabele mogą blokować wdrożenie lub aplikację",
          "Bo każdy test musi mierzyć czas UI",
          "To nie ma znaczenia",
          "Tylko dla aplikacji mobilnych"
        ],
        "correctAnswer": 0,
        "explanation": "Długa migracja może być ryzykiem operacyjnym."
      },
      {
        "id": "q20-4-8",
        "question": "Co powinno znaleźć się w review migracji?",
        "options": [
          "Rollback, wpływ na dane, indeksy, constraints i kompatybilność",
          "Tylko nazwa pliku",
          "Kolor terminala",
          "Lista testerów"
        ],
        "correctAnswer": 0,
        "explanation": "Review migracji musi uwzględniać bezpieczeństwo danych i wdrożenia."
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
      "Migrację testuj na danych istniejących, nie tylko na pustej bazie.",
      "Seed powinien być mały i jawny; resztę danych twórz w testach.",
      "Cleanup bez filtra jest defektem bezpieczeństwa środowiska.",
      "Przy dużych zmianach schematu myśl o kompatybilności starej i nowej wersji aplikacji."
    ],
    "commonMistakes": [
      {
        "mistake": "Migracje bez rollbacku lub planu awaryjnego",
        "solution": "Opisz, jak cofnąć zmianę albo jak bezpiecznie przejść przez wdrożenie."
      },
      {
        "mistake": "Zbyt duży seed",
        "solution": "Utrzymuj minimalne dane bazowe i twórz resztę per test."
      },
      {
        "mistake": "Cleanup usuwający cudze dane",
        "solution": "Filtruj po run_id, tenant_id lub danych utworzonych przez test."
      },
      {
        "mistake": "Brak testu na danych historycznych",
        "solution": "Uruchamiaj migrację na reprezentatywnej kopii danych."
      }
    ]
  }
};
