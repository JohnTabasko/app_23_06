import type { Lesson } from "../../../renderer/types";

export const lesson9_2: Lesson = {
  "id": "9.2",
  "moduleId": 9,
  "title": "Typowe problemy i rozwiązania",
  "duration": "105 min",
  "description": "Timeouty, element not found, flaky tests, strict mode, auth, różnice CI vs local i systematyczny triage.",
  "order": 2,
  "difficulty": "intermediate",
  "tags": [
    "debugging",
    "troubleshooting",
    "stability",
    "observability"
  ],
  "content": {
    "objective": "Po ukończeniu lekcji potrafisz diagnozować problemy z obszaru „Typowe problemy i rozwiązania”, zbierać właściwe artefakty i projektować testy bardziej odporne na niestabilność.",
    "theory": "# Typowe problemy i rozwiązania\n\n## 1. Timeout to objaw, nie diagnoza\n\nTimeout mówi tylko, że oczekiwany warunek nie pojawił się w czasie. Przyczyną może być zły lokator, brak danych, błąd API, przekierowanie do loginu, wolne środowisko albo race condition. Zwiększenie timeoutu bez analizy jedynie opóźnia porażkę.\n\n## 2. Element not found\n\nNajpierw sprawdź, czy użytkownik jest na właściwej stronie, czy dane istnieją i czy element jest dostępny dla użytkownika. Dopiero później poprawiaj lokator. Trace zwykle szybko pokazuje, czy problemem jest selektor, nawigacja czy stan aplikacji.\n\n## 3. Strict mode\n\nStrict mode violation oznacza, że lokator wskazuje wiele elementów. To dobrze — Playwright chroni test przed przypadkowym kliknięciem. Doprecyzuj lokator przez rolę, nazwę, `filter`, kontekst komponentu albo test id.\n\n## 4. CI vs local\n\nRóżnice między CI i lokalnym środowiskiem wynikają z prędkości, headless mode, braku danych, innych zmiennych, timezone, viewportu, uprawnień albo zależności. Diagnozuj przez porównanie konfiguracji i artefakty.\n\n## 5. Podsumowanie\n\nTypowe problemy mają typowe ścieżki diagnozy. Zespół powinien mieć runbook troubleshootingowy, zamiast za każdym razem zaczynać od zera.\n",
    "codeExamples": [
      "// Doprecyzowanie strict mode przez kontekst wiersza.\nconst row = page.getByRole('row').filter({ hasText: 'Zamówienie #123' });\nawait row.getByRole('button', { name: 'Szczegóły' }).click();\n",
      "# Minimalna procedura CI vs local\n1. Porównaj BASE_URL i env.\n2. Sprawdź storageState/auth.\n3. Otwórz trace z CI.\n4. Sprawdź console/pageerror/requestfailed.\n5. Porównaj viewport/timezone/locale.\n"
    ],
    "exercises": [
      {
        "id": "ex-9-2-1",
        "title": "Hipotezy diagnostyczne",
        "description": "Dla awarii z obszaru „Typowe problemy i rozwiązania” wypisz trzy hipotezy i artefakt, który je potwierdzi lub obali."
      },
      {
        "id": "ex-9-2-2",
        "title": "Trace analysis",
        "description": "Przeanalizuj trace nieudanego testu i opisz ostatni poprawny stan, akcję wywołującą błąd i brakującą asercję."
      },
      {
        "id": "ex-9-2-3",
        "title": "Console i network logs",
        "description": "Dodaj zbieranie console, pageerror i requestfailed do testu diagnostycznego."
      },
      {
        "id": "ex-9-2-4",
        "title": "Flaky classification",
        "description": "Sklasyfikuj flaky test jako problem danych, selektora, synchronizacji, środowiska albo zależności."
      },
      {
        "id": "ex-9-2-5",
        "title": "Cleanup i recovery",
        "description": "Dodaj finally lub fixture cleanup gwarantujące usunięcie danych nawet przy awarii."
      },
      {
        "id": "ex-9-2-6",
        "title": "Alert użyteczny",
        "description": "Zaprojektuj alert dla regresji testów, który zawiera właściciela, link do raportu i zakres wpływu."
      }
    ],
    "quiz": [
      {
        "id": "q9-2-1",
        "question": "Co jest pierwszym krokiem dobrej diagnozy?",
        "options": [
          "Postawienie hipotezy i zebranie artefaktów",
          "Zwiększenie timeoutu",
          "Usunięcie testu",
          "Ignorowanie CI"
        ],
        "correctAnswer": 0,
        "explanation": "Diagnoza powinna być kierowana pytaniem i dowodem."
      },
      {
        "id": "q9-2-2",
        "question": "Co najlepiej pokazuje Trace Viewer?",
        "options": [
          "Kolejność akcji, snapshoty DOM, network i moment awarii",
          "Tylko coverage",
          "Sekrety użytkownika",
          "Historię Git"
        ],
        "correctAnswer": 0,
        "explanation": "Trace pozwala odtworzyć przebieg testu bez lokalnej reprodukcji."
      },
      {
        "id": "q9-2-3",
        "question": "Dlaczego retry nie jest naprawą flaky testu?",
        "options": [
          "Bo maskuje objaw, jeśli nie analizujemy przyczyny",
          "Bo zawsze jest zakazany",
          "Bo działa tylko lokalnie",
          "Bo usuwa trace"
        ],
        "correctAnswer": 0,
        "explanation": "Retry może dać czasową odporność, ale źródło niestabilności nadal istnieje."
      },
      {
        "id": "q9-2-4",
        "question": "Co powinien zrobić catch w teście?",
        "options": [
          "Dodać kontekst i ponownie rzucić błąd",
          "Połknąć wyjątek",
          "Zawsze oznaczyć test jako passed",
          "Usunąć screenshot"
        ],
        "correctAnswer": 0,
        "explanation": "Błędu nie wolno ukrywać; diagnostyka ma go wzbogacić."
      },
      {
        "id": "q9-2-5",
        "question": "Co jest typową przyczyną strict mode violation?",
        "options": [
          "Lokator znajduje więcej niż jeden element",
          "Brak internetu",
          "Błąd TypeScriptu",
          "Niepoprawny commit"
        ],
        "correctAnswer": 0,
        "explanation": "Playwright wymaga jednoznacznego lokatora dla wielu akcji."
      },
      {
        "id": "q9-2-6",
        "question": "Jaki alert jest użyteczny?",
        "options": [
          "Taki, który wskazuje wpływ, właściciela i link do diagnostyki",
          "Każdy pojedynczy log",
          "Alert bez kontekstu",
          "Tylko wiadomość 'failed'"
        ],
        "correctAnswer": 0,
        "explanation": "Alert musi prowadzić do działania i skracać triage."
      },
      {
        "id": "q9-2-7",
        "question": "Co oznacza test independence?",
        "options": [
          "Test nie zależy od kolejności ani danych zostawionych przez inne testy",
          "Test działa tylko po innym teście",
          "Test nie ma asercji",
          "Test używa jednego konta globalnego"
        ],
        "correctAnswer": 0,
        "explanation": "Niezależność jest warunkiem równoległości i wiarygodności."
      },
      {
        "id": "q9-2-8",
        "question": "Najważniejsza zasada lekcji „Typowe problemy i rozwiązania” to:",
        "options": [
          "Awaria testu ma prowadzić do przyczyny, nie tylko do czerwonego statusu",
          "Najważniejszy jest długi timeout",
          "Brak artefaktów jest zaletą",
          "Flaky testy są normalne i nie wymagają reakcji"
        ],
        "correctAnswer": 0,
        "explanation": "Debugging i troubleshooting mają skracać czas od objawu do decyzji."
      }
    ],
    "references": [
      {
        "title": "Playwright Debugging",
        "url": "https://playwright.dev/docs/debug",
        "description": "Oficjalny przewodnik po Inspectorze, UI Mode i debugowaniu testów Playwright."
      },
      {
        "title": "Playwright Trace Viewer",
        "url": "https://playwright.dev/docs/trace-viewer",
        "description": "Dokumentacja nagrywania i analizy trace."
      },
      {
        "title": "Playwright Test Retries",
        "url": "https://playwright.dev/docs/test-retries",
        "description": "Retry, flaky tests i raportowanie ponowień w Playwright Test."
      },
      {
        "title": "Google SRE Book - Monitoring",
        "url": "https://sre.google/sre-book/monitoring-distributed-systems/",
        "description": "Kontekst metryk, alertów i obserwowalności systemów."
      }
    ],
    "tipsAndTricks": [
      "Diagnozę zaczynaj od hipotezy: co dokładnie mogło zawieść i jaki artefakt to potwierdzi?",
      "Trace jest najcenniejszy wtedy, gdy jest dostępny z nieudanego przebiegu CI, nie tylko lokalnie.",
      "Flaky test traktuj jak błąd produktu testowego, nie jak irytujący przypadek losowy.",
      "Alerty testowe powinny prowadzić do działania; zbyt głośne alerty szybko przestają być czytane."
    ],
    "commonMistakes": [
      {
        "mistake": "Naprawianie timeoutu przez zwiększanie timeoutu",
        "solution": "Najpierw ustal, jaki stan nie pojawił się w czasie i dlaczego."
      },
      {
        "mistake": "Brak artefaktów z CI",
        "solution": "Zbieraj trace, screenshot, video, console logs i network logs co najmniej dla porażek."
      },
      {
        "mistake": "Retry bez analizy flaky rate",
        "solution": "Mierz ponowienia, klasyfikuj przyczyny i usuwaj źródła niestabilności."
      },
      {
        "mistake": "Try/catch ukrywający błąd",
        "solution": "Dodaj kontekst diagnostyczny i ponownie rzuć wyjątek."
      }
    ]
  }
};
