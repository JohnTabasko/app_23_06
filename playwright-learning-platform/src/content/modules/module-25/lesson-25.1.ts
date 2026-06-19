import type { Lesson } from "../../../renderer/types";

export const lesson25_1: Lesson = {
  "id": "25.1",
  "moduleId": 25,
  "title": "Linux CLI i bash dla testerów",
  "duration": "120 min",
  "description": "Terminal, grep, find, curl, jq, procesy, pliki, exit codes, pipe’y i skrypty diagnostyczne używane w testach i CI.",
  "order": 1,
  "difficulty": "intermediate",
  "tags": [
    "linux",
    "bash",
    "cli",
    "curl",
    "jq",
    "diagnostics"
  ],
  "content": {
    "objective": "Po ukończeniu lekcji potrafisz używać terminala jako narzędzia diagnostycznego: analizować logi, wykonywać requesty, filtrować JSON, sprawdzać procesy i pisać proste skrypty wspierające testy oraz CI.",
    "theory": "# Linux CLI i bash dla testerów\n\n## 1. Terminal jako lupa diagnostyczna\n\nTester full stack często pracuje w przeglądarce, ale prawdziwa diagnoza wielu problemów zaczyna się w terminalu. To tam sprawdzamy logi, uruchamiamy testy, wykonujemy requesty, analizujemy pliki JSON, badamy zmienne środowiskowe i obserwujemy procesy. Znajomość CLI nie jest dodatkiem — jest podstawowym narzędziem pracy inżynierskiej.\n\nTerminal uczy precyzji. Komenda powinna odpowiadać na konkretne pytanie: czy endpoint odpowiada? Czy log zawiera correlation ID? Czy proces nasłuchuje na porcie? Czy plik raportu powstał? Taki sposób pracy skraca diagnozę i zmniejsza zależność od „magii” narzędzi graficznych.\n\n## 2. Pipe’y i kompozycja narzędzi\n\nSiła Uniksa polega na łączeniu małych programów. `cat`, `grep`, `awk`, `sed`, `jq`, `sort`, `uniq`, `head`, `tail` można zestawiać w potoki. Dzięki temu z dużego pliku logów można szybko wydobyć interesujące zdarzenia.\n\nPrzykład: znajdź błędy dla jednego correlation ID:\n\n```bash\ngrep 'checkout-123' app.log | grep ERROR | tail -20\n```\n\n## 3. curl i jq\n\n`curl` pozwala wykonywać requesty HTTP bez UI. `jq` pozwala czytać i filtrować JSON. Razem są niezastąpione przy diagnozie API.\n\n```bash\ncurl -s -H \"Authorization: Bearer $TOKEN\" https://api.example.test/orders/123 | jq '.status'\n```\n\nTakie polecenie jest często szybsze niż uruchomienie całej aplikacji.\n\n## 4. Exit codes\n\nW CI liczy się kod wyjścia. `0` oznacza sukces, wartość różna od zera — błąd. Skrypty testowe powinny poprawnie kończyć się kodem błędu, jeżeli warunek jakości nie został spełniony.\n\n## 5. Skrypty diagnostyczne\n\nProsty skrypt bash może sprawdzić gotowość środowiska: wersję Node.js, dostępność API, połączenie z bazą, wymagane zmienne i obecność przeglądarek Playwright. Taki skrypt oszczędza czas całemu zespołowi.\n\n## 6. Podsumowanie\n\nLinux CLI i bash nie zastępują frameworków testowych, ale są narzędziem szybkiego rozumienia środowiska. Tester, który umie diagnozować z terminala, szybciej odróżnia błąd aplikacji od błędu konfiguracji.\n",
    "codeExamples": [
      "#!/usr/bin/env bash\nset -euo pipefail\n\n: \"${BASE_URL:?BASE_URL is required}\"\n\ncurl -fsS \"$BASE_URL/health\" | jq '.status'\nnode --version\nnpx playwright --version\n",
      "# Analiza logów testowego przebiegu\ngrep \"$CORRELATION_ID\" logs/app.log   | jq -R 'select(length > 0)'   | tail -50\n"
    ],
    "exercises": [
      {
        "id": "ex-25-1-1",
        "title": "Procedura diagnostyczna",
        "description": "Dla tematu „Linux CLI i bash dla testerów” zapisz procedurę: komendy, oczekiwane wyniki i możliwe wnioski."
      },
      {
        "id": "ex-25-1-2",
        "title": "Automatyzacja setupu",
        "description": "Zaprojektuj skrypt lub konfigurację uruchamiającą środowisko testowe od zera."
      },
      {
        "id": "ex-25-1-3",
        "title": "Healthcheck",
        "description": "Dodaj mechanizm czekania na gotowość usługi bez użycia stałego timeoutu."
      },
      {
        "id": "ex-25-1-4",
        "title": "Bezpieczeństwo konfiguracji",
        "description": "Wskaż, które dane są sekretami i jak powinny być przekazywane w CI."
      },
      {
        "id": "ex-25-1-5",
        "title": "Awaria zależności",
        "description": "Opisz, jak zasymulujesz niedostępność usługi i jak sprawdzisz zachowanie aplikacji."
      },
      {
        "id": "ex-25-1-6",
        "title": "Dokumentacja operacyjna",
        "description": "Napisz krótki runbook dla testera uruchamiającego środowisko lokalnie."
      }
    ],
    "quiz": [
      {
        "id": "q25-1-1",
        "question": "Dlaczego tester full stack powinien znać podstawy DevOps?",
        "options": [
          "Bo testy zależą od środowiska, sieci, konfiguracji i procesu uruchomienia",
          "Aby zastąpić cały zespół platformowy",
          "Wyłącznie dla ozdoby CV",
          "Nie powinien ich znać"
        ],
        "correctAnswer": 0,
        "explanation": "Wiele awarii testów wynika ze środowiska, a nie z samego kodu testowego."
      },
      {
        "id": "q25-1-2",
        "question": "Co jest lepsze niż sleep przy starcie zależności?",
        "options": [
          "Healthcheck lub oczekiwanie na konkretny stan usługi",
          "Dłuższy sleep",
          "Losowy retry bez logów",
          "Ignorowanie błędu"
        ],
        "correctAnswer": 0,
        "explanation": "Healthcheck sprawdza gotowość, a nie upływ czasu."
      },
      {
        "id": "q25-1-3",
        "question": "Gdzie nie powinny znajdować się sekrety?",
        "options": [
          "W repozytorium i logach",
          "W secret managerze",
          "W bezpiecznych zmiennych CI",
          "W kontrolowanym vault"
        ],
        "correctAnswer": 0,
        "explanation": "Sekret zapisany w repozytorium lub logu jest potencjalnie ujawniony."
      },
      {
        "id": "q25-1-4",
        "question": "Po co używać Docker Compose w testach?",
        "options": [
          "Aby odtwarzać zestaw zależności w kontrolowany sposób",
          "Aby ręcznie klikać UI",
          "Aby zastąpić asercje",
          "Aby wyłączyć bazę danych"
        ],
        "correctAnswer": 0,
        "explanation": "Compose pozwala uruchomić aplikację, bazę i zależności jako powtarzalne środowisko."
      },
      {
        "id": "q25-1-5",
        "question": "Co pomaga diagnozować problemy DNS?",
        "options": [
          "dig lub nslookup",
          "toHaveText",
          "git revert",
          "screenshot UI"
        ],
        "correctAnswer": 0,
        "explanation": "Narzędzia DNS pozwalają sprawdzić rozwiązywanie nazw."
      },
      {
        "id": "q25-1-6",
        "question": "Czym jest feature flag?",
        "options": [
          "Mechanizmem kontrolowanego włączania funkcji bez osobnego deployu",
          "Nowym typem bazy",
          "Zrzutem ekranu",
          "Rodzajem mocka"
        ],
        "correctAnswer": 0,
        "explanation": "Flagi pozwalają sterować dostępnością funkcji i rolloutem."
      },
      {
        "id": "q25-1-7",
        "question": "Co oznacza ephemeral environment?",
        "options": [
          "Tymczasowe środowisko tworzone np. dla PR lub testu",
          "Stałą produkcję",
          "Lokalny plik tekstowy",
          "Wyłącznie branch w Git"
        ],
        "correctAnswer": 0,
        "explanation": "Środowiska efemeryczne są tworzone i usuwane automatycznie."
      },
      {
        "id": "q25-1-8",
        "question": "Najważniejsza idea lekcji „Linux CLI i bash dla testerów” to:",
        "options": [
          "Środowisko testowe musi być powtarzalne, obserwowalne i bezpiecznie konfigurowane",
          "Testy powinny zależeć od ręcznej konfiguracji",
          "Sekrety można logować",
          "Healthchecki są zbędne"
        ],
        "correctAnswer": 0,
        "explanation": "Powtarzalność i bezpieczeństwo środowiska decydują o wiarygodności testów."
      }
    ],
    "references": [
      {
        "title": "The Linux Command Line",
        "url": "https://linuxcommand.org/tlcl.php",
        "description": "Przystępne wprowadzenie do pracy w terminalu Linux."
      },
      {
        "title": "Docker Compose Documentation",
        "url": "https://docs.docker.com/compose/",
        "description": "Dokumentacja uruchamiania wielokontenerowych środowisk lokalnych i testowych."
      },
      {
        "title": "Kubernetes Documentation",
        "url": "https://kubernetes.io/docs/home/",
        "description": "Oficjalna dokumentacja Kubernetes."
      },
      {
        "title": "Mozilla MDN - HTTP",
        "url": "https://developer.mozilla.org/en-US/docs/Web/HTTP",
        "description": "Rzetelne źródło wiedzy o HTTP, nagłówkach, cookies, CORS i TLS."
      }
    ],
    "tipsAndTricks": [
      "Środowisko testowe jest częścią produktu testowego — musi być wersjonowane, opisane i odtwarzalne.",
      "Każda komenda diagnostyczna powinna prowadzić do hipotezy: co sprawdzam i jaki wynik potwierdzi problem?",
      "Sekrety nigdy nie powinny trafiać do repozytorium ani do logów testowych.",
      "Feature flagi testuj jak kontrakt: wariant włączony, wyłączony, rollout częściowy i rollback."
    ],
    "commonMistakes": [
      {
        "mistake": "Ręczna konfiguracja środowiska bez dokumentacji",
        "solution": "Automatyzuj setup przez skrypty, Docker Compose lub manifesty i opisuj wymagane zmienne."
      },
      {
        "mistake": "Debugowanie sieci bez podstaw HTTP/DNS/TLS",
        "solution": "Używaj curl, dig/nslookup, nagłówków i logów proxy, aby rozdzielać warstwy problemu."
      },
      {
        "mistake": "Sekrety w plikach konfiguracyjnych",
        "solution": "Korzystaj z secret managera, zmiennych środowiskowych i bezpiecznej redakcji logów."
      },
      {
        "mistake": "Brak healthchecków usług w testach",
        "solution": "Czekaj na gotowość zależności przez healthcheck, nie przez arbitralny sleep."
      }
    ]
  }
};
