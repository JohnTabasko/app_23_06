import type { Lesson } from "../../../renderer/types";

export const lesson20_1: Lesson = {
  "id": "20.1",
  "moduleId": 20,
  "title": "SQL essentials",
  "duration": "135 min",
  "description": "SELECT, JOIN, GROUP BY, agregacje, filtry, sortowanie i czytanie danych testowych w relacyjnej bazie danych.",
  "order": 1,
  "difficulty": "intermediate",
  "tags": [
    "sql",
    "select",
    "join",
    "group-by",
    "data-validation",
    "database-testing"
  ],
  "content": {
    "objective": "Po ukończeniu lekcji potrafisz pisać czytelne zapytania SQL do weryfikacji danych testowych, rozumiesz podstawowe operacje SELECT/JOIN/GROUP BY i wiesz, jak używać SQL jako narzędzia diagnostycznego w pracy full stack testera.",
    "theory": "# SQL essentials\n\n## 1. Dlaczego tester full stack potrzebuje SQL?\n\nInterfejs użytkownika pokazuje skutek, API pokazuje kontrakt komunikacji, ale baza danych często ujawnia prawdę o stanie systemu. Jeżeli użytkownik widzi zamówienie jako opłacone, API zwraca status `paid`, a tabela płatności zawiera niezaksięgowaną transakcję, mamy problem spójności, którego nie da się dobrze zrozumieć bez zajrzenia do danych.\n\nSQL jest dla testera językiem obserwacji. Nie służy wyłącznie do przygotowywania danych; pozwala weryfikować skutki działań UI i API, diagnozować błędy środowiskowe, analizować migracje, sprawdzać audyt i potwierdzać integralność procesów biznesowych.\n\n## 2. SELECT jako mikroskop\n\nPodstawowe zapytanie `SELECT` powinno być precyzyjne. Zamiast pobierać wszystko przez `SELECT *`, lepiej wskazać pola istotne dla hipotezy testowej. Zapytanie testowe jest częścią dokumentacji: pokazuje, co dokładnie uznajemy za dowód poprawności.\n\n```sql\nSELECT id, status, total_gross, currency\nFROM orders\nWHERE external_id = :run_id;\n```\n\nTakie zapytanie mówi: interesuje nas konkretne zamówienie utworzone w danym przebiegu testów, jego status, kwota i waluta. Nie pobieramy pól przypadkowych.\n\n## 3. Filtrowanie i deterministyczne dane\n\nTesty powinny odwoływać się do danych w sposób jednoznaczny. Najczęściej używamy `run_id`, `external_id`, unikalnego e-maila albo identyfikatora zwróconego przez API. Zapytania bez precyzyjnego `WHERE` są niebezpieczne: mogą przejść przypadkiem, bo w bazie istnieją stare dane.\n\nW praktyce warto przyjąć zasadę: każdy test tworzący dane zapisuje unikalny identyfikator, który później pojawia się w asercjach, logach i cleanupie.\n\n## 4. JOIN: sprawdzanie relacji\n\nSystemy biznesowe rzadko zapisują wszystko w jednej tabeli. Zamówienie ma pozycje, płatność, historię statusów, adres dostawy i wpis audytowy. `JOIN` pozwala zobaczyć spójny obraz procesu.\n\n```sql\nSELECT o.id, o.status, i.sku, i.quantity\nFROM orders o\nJOIN order_items i ON i.order_id = o.id\nWHERE o.external_id = :run_id;\n```\n\nDzięki temu test może sprawdzić nie tylko, że zamówienie istnieje, lecz także że zapisano właściwe pozycje.\n\n## 5. Agregacje i GROUP BY\n\nAgregacje pomagają odpowiadać na pytania ilościowe: ile pozycji ma zamówienie, jaka jest suma płatności, ile zdarzeń audytu zapisano, czy nie powstały duplikaty. `COUNT`, `SUM`, `MIN`, `MAX` i `AVG` są codziennymi narzędziami diagnostycznymi.\n\n```sql\nSELECT order_id, COUNT(*) AS items_count, SUM(quantity) AS total_quantity\nFROM order_items\nWHERE order_id = :order_id\nGROUP BY order_id;\n```\n\n## 6. Sortowanie i najnowszy stan\n\nW systemach z historią zdarzeń często interesuje nas ostatni wpis. Wtedy używamy `ORDER BY created_at DESC` oraz `LIMIT 1`. Trzeba jednak uważać: jeśli dwa zdarzenia mogą mieć ten sam timestamp, lepiej sortować dodatkowo po rosnącym identyfikatorze.\n\n## 7. Case study: zamówienie po checkout\n\nPo przejściu checkoutu test E2E widzi ekran sukcesu. Test API zwraca `201 Created`. SQL pozwala sprawdzić trzecią warstwę: czy w bazie istnieje zamówienie, pozycje zamówienia, płatność i wpis audytowy. Jeżeli UI i API wyglądają poprawnie, ale brakuje audytu, błąd może mieć znaczenie regulacyjne.\n\n## 8. Podsumowanie\n\nSQL jest podstawowym narzędziem testera full stack. Pozwala przejść od obserwacji powierzchownej do weryfikacji stanu systemu. Dobrze napisane zapytanie jest precyzyjne, deterministyczne i powiązane z ryzykiem testowym.\n\n## Pytania kontrolne\n\n1. Dlaczego `SELECT *` bywa złą praktyką w testach?\n2. Po co używać unikalnego `run_id` w danych testowych?\n3. Kiedy potrzebny jest JOIN?\n4. Jak wykryć duplikaty danych za pomocą SQL?\n5. Jak sprawdzić ostatni status procesu w tabeli historii?\n",
    "codeExamples": [
      "-- Weryfikacja zamówienia i jego pozycji po teście API/UI.\nSELECT\n  o.id,\n  o.status,\n  o.total_gross,\n  i.sku,\n  i.quantity\nFROM orders o\nJOIN order_items i ON i.order_id = o.id\nWHERE o.external_id = :run_id\nORDER BY i.sku;\n",
      "-- Wykrywanie duplikatów zdarzeń audytowych.\nSELECT event_type, entity_id, COUNT(*) AS occurrences\nFROM audit_events\nWHERE correlation_id = :correlation_id\nGROUP BY event_type, entity_id\nHAVING COUNT(*) > 1;\n"
    ],
    "exercises": [
      {
        "id": "ex-20-1-1",
        "title": "SELECT diagnostyczny",
        "description": "Napisz zapytanie pobierające tylko pola potrzebne do potwierdzenia statusu zamówienia utworzonego w teście."
      },
      {
        "id": "ex-20-1-2",
        "title": "JOIN zamówienia i pozycji",
        "description": "Połącz tabele orders i order_items, filtrując po external_id testu."
      },
      {
        "id": "ex-20-1-3",
        "title": "Agregacja",
        "description": "Policz liczbę pozycji i łączną ilość produktów w zamówieniu."
      },
      {
        "id": "ex-20-1-4",
        "title": "Duplikaty",
        "description": "Napisz zapytanie wykrywające zdublowane wpisy audytu dla jednego correlation_id."
      },
      {
        "id": "ex-20-1-5",
        "title": "Ostatni status",
        "description": "Pobierz ostatni wpis z historii statusów zamówienia, uwzględniając sortowanie deterministyczne."
      },
      {
        "id": "ex-20-1-6",
        "title": "SQL jako asercja",
        "description": "Opisz, które zapytania SQL dodasz do testu checkoutu i dlaczego."
      }
    ],
    "quiz": [
      {
        "id": "q20-1-1",
        "question": "Po co testerowi SQL?",
        "options": [
          "Do weryfikacji i diagnozy stanu systemu w bazie danych",
          "Wyłącznie do stylowania UI",
          "Do zastąpienia wszystkich testów",
          "Tylko dla administratorów baz"
        ],
        "correctAnswer": 0,
        "explanation": "SQL pozwala sprawdzić rzeczywisty stan danych po operacjach UI/API."
      },
      {
        "id": "q20-1-2",
        "question": "Dlaczego warto unikać SELECT * w testach?",
        "options": [
          "Bo pobiera pola nieistotne i zaciemnia intencję asercji",
          "Bo SQL go nie obsługuje",
          "Bo zawsze zmienia dane",
          "Bo działa tylko w produkcji"
        ],
        "correctAnswer": 0,
        "explanation": "Precyzyjny SELECT dokumentuje, które dane są dowodem poprawności."
      },
      {
        "id": "q20-1-3",
        "question": "Do czego służy JOIN?",
        "options": [
          "Do łączenia powiązanych danych z wielu tabel",
          "Do usuwania indeksów",
          "Do formatowania kodu",
          "Do instalacji zależności"
        ],
        "correctAnswer": 0,
        "explanation": "JOIN pozwala sprawdzić relacje, np. zamówienie i jego pozycje."
      },
      {
        "id": "q20-1-4",
        "question": "Jak wykryć duplikaty?",
        "options": [
          "GROUP BY z HAVING COUNT(*) > 1",
          "ORDER BY bez WHERE",
          "SELECT bez tabeli",
          "Tylko przez UI"
        ],
        "correctAnswer": 0,
        "explanation": "Grupowanie i HAVING pozwalają znaleźć powtarzające się rekordy."
      },
      {
        "id": "q20-1-5",
        "question": "Po co używać run_id?",
        "options": [
          "Aby jednoznacznie powiązać dane z przebiegiem testu",
          "Aby spowolnić zapytania",
          "Aby ukryć dane",
          "Aby zastąpić cleanup"
        ],
        "correctAnswer": 0,
        "explanation": "run_id pomaga filtrować dane i diagnozować testy równoległe."
      },
      {
        "id": "q20-1-6",
        "question": "Co jest częstym błędem w SQL testowym?",
        "options": [
          "Brak precyzyjnego WHERE",
          "Użycie aliasów",
          "Sprawdzenie COUNT",
          "JOIN po kluczu obcym"
        ],
        "correctAnswer": 0,
        "explanation": "Bez WHERE test może korzystać ze starych lub cudzych danych."
      },
      {
        "id": "q20-1-7",
        "question": "Która agregacja policzy rekordy?",
        "options": [
          "COUNT(*)",
          "SUM(text)",
          "ORDER BY",
          "LIMIT"
        ],
        "correctAnswer": 0,
        "explanation": "COUNT zwraca liczbę rekordów w grupie lub wyniku."
      },
      {
        "id": "q20-1-8",
        "question": "Jak pobrać najnowszy wpis historii?",
        "options": [
          "ORDER BY created_at DESC, id DESC LIMIT 1",
          "SELECT * bez sortowania",
          "DELETE FROM history",
          "GROUP BY bez agregacji"
        ],
        "correctAnswer": 0,
        "explanation": "Sortowanie malejące i LIMIT pozwalają wskazać ostatni rekord."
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
      "Każde zapytanie testowe powinno mieć jasną hipotezę.",
      "Unikalny identyfikator przebiegu testu ułatwia asercje i cleanup.",
      "JOIN jest często lepszym dowodem niż kilka niezależnych SELECT-ów.",
      "SQL w testach powinien być czytelny dla osoby diagnozującej awarię."
    ],
    "commonMistakes": [
      {
        "mistake": "Brak WHERE",
        "solution": "Filtruj po ID utworzonym przez test, run_id lub correlation_id."
      },
      {
        "mistake": "SELECT * jako asercja",
        "solution": "Pobieraj tylko pola istotne dla sprawdzanej hipotezy."
      },
      {
        "mistake": "Ignorowanie relacji",
        "solution": "Sprawdzaj tabele zależne przez JOIN."
      },
      {
        "mistake": "Asercje oparte na starych danych",
        "solution": "Twórz dane deterministycznie i izoluj je per test."
      }
    ]
  }
};
