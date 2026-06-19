import type { Lesson } from '../../../renderer/types';

export const lesson1_2: Lesson = {
  "id": "1.2",
  "moduleId": 1,
  "title": "Instalacja i konfiguracja środowiska",
  "duration": "90 min",
  "description": "Instalacja Playwright, konfiguracja TypeScript, Node.js, przeglądarek, skryptów npm i diagnostyka pierwszego uruchomienia.",
  "order": 2,
  "difficulty": "beginner",
  "tags": [
    "installation",
    "setup",
    "node",
    "typescript",
    "npm",
    "browsers"
  ],
  "content": {
    "objective": "Po ukończeniu lekcji potrafisz zainstalować Playwright w projekcie TypeScript, uruchomić pierwszy test, skonfigurować skrypty npm i zdiagnozować typowe problemy środowiskowe.",
    "theory": "# Instalacja i konfiguracja środowiska\n\n## 1. Środowisko jako fundament stabilności\n\nPierwsze problemy z automatyzacją rzadko wynikają z samego testu. Częściej pojawiają się przez różnice wersji Node.js, brak przeglądarek, nieaktualny lockfile, błędne zmienne środowiskowe albo niejasne skrypty. Dlatego instalacja nie jest mechanicznym krokiem — jest początkiem budowania powtarzalnego środowiska.\n\n## 2. Node.js i npm\n\nPlaywright działa w ekosystemie Node.js. W projekcie zespołowym warto jawnie ustalić wersję Node, np. przez `.nvmrc`, Volta albo dokumentację. Różne wersje runtime’u potrafią powodować subtelne różnice w zależnościach.\n\nDo instalacji zależności w CI używamy zwykle `npm ci`, ponieważ respektuje `package-lock.json`. Lokalnie można używać `npm install`, ale lockfile powinien być świadomie commitowany.\n\n## 3. Instalacja Playwright\n\nNajprostsza ścieżka to:\n\n```bash\nnpm init playwright@latest\n```\n\nGenerator przygotowuje konfigurację, przykładowe testy i instaluje przeglądarki. W istniejącym projekcie można dodać paczkę ręcznie, ale początkujący zespół powinien przejść przez generator, aby zobaczyć rekomendowaną strukturę.\n\n## 4. TypeScript\n\nTypeScript zwiększa bezpieczeństwo kodu testowego. Już od początku warto mieć `tsconfig.json`, typecheck w CI i edytor skonfigurowany do podpowiedzi typów. Testy są kodem, więc zasługują na te same mechanizmy jakości co aplikacja.\n\n## 5. Skrypty npm\n\nSkrypty powinny opisywać workflow:\n\n```json\n{\n  \"scripts\": {\n    \"test\": \"playwright test\",\n    \"test:ui\": \"playwright test --ui\",\n    \"test:headed\": \"playwright test --headed\",\n    \"test:debug\": \"playwright test --debug\",\n    \"report\": \"playwright show-report\"\n  }\n}\n```\n\nNowa osoba w projekcie powinna umieć uruchomić testy bez pytania autora o prywatne komendy.\n\n## 6. Diagnostyka pierwszego uruchomienia\n\nJeśli pierwszy test nie działa, sprawdź kolejno: wersję Node, instalację zależności, instalację przeglądarek, ścieżkę `baseURL`, port aplikacji, proxy, uprawnienia systemowe i logi. Nie zaczynaj od zmiany testu, dopóki nie wiesz, czy środowisko działa.\n\n## 7. Podsumowanie\n\nDobra instalacja jest powtarzalna, udokumentowana i gotowa do CI. Jeżeli środowisko jest niestabilne, testy będą niesprawiedliwie oskarżane o flaky zachowanie.\n",
    "codeExamples": [
      "# Minimalny setup\nnpm init playwright@latest\nnpx playwright test\nnpx playwright show-report\n",
      "{\n  \"scripts\": {\n    \"test\": \"playwright test\",\n    \"test:ui\": \"playwright test --ui\",\n    \"test:headed\": \"playwright test --headed\",\n    \"test:debug\": \"playwright test --debug\",\n    \"report\": \"playwright show-report\",\n    \"typecheck\": \"tsc --noEmit\"\n  }\n}\n"
    ],
    "exercises": [
      {
        "id": "ex-1-2-1",
        "title": "Notatka koncepcyjna",
        "description": "Wyjaśnij własnymi słowami temat „Instalacja i konfiguracja środowiska” i wskaż, jakie ryzyko rozwiązuje w projekcie testowym."
      },
      {
        "id": "ex-1-2-2",
        "title": "Minimalny przykład",
        "description": "Przygotuj najprostszy działający przykład kodu lub konfiguracji i opisz każdy jego fragment komentarzem."
      },
      {
        "id": "ex-1-2-3",
        "title": "Wariant profesjonalny",
        "description": "Rozbuduj przykład o diagnostykę, czytelne nazwy, obsługę konfiguracji albo stabilne lokatory."
      },
      {
        "id": "ex-1-2-4",
        "title": "Antywzorzec",
        "description": "Zapisz przykład błędnego podejścia do tego tematu i wyjaśnij, dlaczego będzie problematyczny w CI."
      },
      {
        "id": "ex-1-2-5",
        "title": "Checklist review",
        "description": "Ułóż krótką checklistę code review dla tego zagadnienia."
      },
      {
        "id": "ex-1-2-6",
        "title": "Połączenie z praktyką",
        "description": "Wskaż, jak ten temat wpływa na stabilność, wydajność albo diagnostykę testów w realnym projekcie."
      }
    ],
    "quiz": [
      {
        "id": "q1-2-1",
        "question": "Jaki jest najważniejszy cel lekcji „Instalacja i konfiguracja środowiska”?",
        "options": [
          "Zrozumienie fundamentu, na którym będą budowane stabilne testy",
          "Zapamiętanie przypadkowej komendy",
          "Pominięcie konfiguracji",
          "Pisanie testów bez asercji"
        ],
        "correctAnswer": 0,
        "explanation": "Początkowe lekcje budują pojęcia, które decydują o jakości całego frameworka testowego."
      },
      {
        "id": "q1-2-2",
        "question": "Dlaczego projekt testowy powinien mieć jawne skrypty npm?",
        "options": [
          "Bo skrypty dokumentują sposób uruchamiania i ułatwiają CI",
          "Bo są wymagane do działania HTML",
          "Bo zastępują wszystkie testy",
          "Bo ukrywają zależności"
        ],
        "correctAnswer": 0,
        "explanation": "Czytelne skrypty zmniejszają próg wejścia i ograniczają różnice między lokalnym uruchomieniem a CI."
      },
      {
        "id": "q1-2-3",
        "question": "Co jest lepsze niż stały timeout w teście?",
        "options": [
          "Oczekiwanie na znaczący stan strony, API albo procesu",
          "Dłuższy timeout",
          "Losowy sleep",
          "Brak asercji"
        ],
        "correctAnswer": 0,
        "explanation": "Stabilne testy czekają na warunek, który ma znaczenie dla scenariusza."
      },
      {
        "id": "q1-2-4",
        "question": "Po co od początku włączać diagnostykę?",
        "options": [
          "Aby awaria w CI prowadziła do przyczyny, a nie tylko do komunikatu o błędzie",
          "Aby test był wolniejszy",
          "Aby ukryć błędy",
          "Aby zastąpić review"
        ],
        "correctAnswer": 0,
        "explanation": "Trace, screenshoty i czytelne kroki skracają czas diagnozy."
      },
      {
        "id": "q1-2-5",
        "question": "Co powinno znaleźć się w pierwszym review testu Playwright?",
        "options": [
          "Cel testu, asercje, lokatory, dane, diagnostyka i konfiguracja",
          "Wyłącznie długość pliku",
          "Kolor terminala",
          "Tylko liczba kliknięć"
        ],
        "correctAnswer": 0,
        "explanation": "Review testu powinno oceniać utrzymywalność i wartość diagnostyczną."
      },
      {
        "id": "q1-2-6",
        "question": "Dlaczego TypeScript jest przydatny od początku?",
        "options": [
          "Pomaga wykrywać błędy kontraktów i danych przed uruchomieniem testu",
          "Zastępuje przeglądarkę",
          "Usuwa potrzebę asercji",
          "Działa tylko z CSS"
        ],
        "correctAnswer": 0,
        "explanation": "Typy zwiększają bezpieczeństwo kodu testowego i dokumentują oczekiwane struktury."
      },
      {
        "id": "q1-2-7",
        "question": "Co oznacza, że Playwright ma auto-waiting?",
        "options": [
          "Wiele akcji i asercji automatycznie czeka na odpowiednie warunki elementu",
          "Playwright zna wszystkie procesy backendowe",
          "Nie trzeba pisać testów",
          "Każdy sleep jest bezpieczny"
        ],
        "correctAnswer": 0,
        "explanation": "Auto-waiting pomaga przy UI, ale nie zastępuje oczekiwania na procesy domenowe."
      },
      {
        "id": "q1-2-8",
        "question": "Jaki jest dobry nawyk przy tworzeniu pierwszych testów?",
        "options": [
          "Nazywać testy językiem zachowania użytkownika i dodawać jasne asercje",
          "Używać wyłącznie XPath",
          "Pomijać expect",
          "Commitować node_modules"
        ],
        "correctAnswer": 0,
        "explanation": "Czytelne nazwy i asercje sprawiają, że testy są zrozumiałe dla zespołu."
      }
    ],
    "references": [
      {
        "title": "Playwright Documentation",
        "url": "https://playwright.dev/docs/intro",
        "description": "Oficjalna dokumentacja Playwright: instalacja, runner, lokatory i dobre praktyki."
      },
      {
        "title": "Playwright Best Practices",
        "url": "https://playwright.dev/docs/best-practices",
        "description": "Oficjalne zalecenia dotyczące stabilnych i czytelnych testów."
      },
      {
        "title": "TypeScript Handbook",
        "url": "https://www.typescriptlang.org/docs/",
        "description": "Podstawy języka TypeScript używanego w profesjonalnych projektach Playwright."
      },
      {
        "title": "Node.js Documentation",
        "url": "https://nodejs.org/docs/latest/api/",
        "description": "Dokumentacja runtime’u Node.js, na którym opiera się ekosystem narzędzi testowych."
      }
    ],
    "tipsAndTricks": [
      "Już od pierwszego dnia traktuj projekt testowy jak kod produkcyjny: z wersjonowaniem, review i jasnymi skryptami.",
      "Nie ucz się Playwrighta przez zapamiętywanie metod. Ucz się przez rozumienie problemów: synchronizacja, izolacja danych, diagnostyka i czytelność.",
      "Każdy test powinien odpowiadać na pytanie: jakie ryzyko zmniejszam i skąd będę wiedzieć, co zawiodło?",
      "Konfigurację zapisuj jawnie; domyślne wartości są wygodne, ale w zespole muszą być świadome."
    ],
    "commonMistakes": [
      {
        "mistake": "Rozpoczynanie od przypadkowego kopiowania testów",
        "solution": "Najpierw zrozum strukturę testu, konfigurację runnera i mechanizm auto-waiting."
      },
      {
        "mistake": "Brak deterministycznego środowiska",
        "solution": "Ustal wersję Node.js, zależności, skrypty npm i wymagane zmienne środowiskowe."
      },
      {
        "mistake": "Pierwsze testy bez diagnostyki",
        "solution": "Od początku używaj trace, screenshotów na awarii i czytelnych nazw testów."
      },
      {
        "mistake": "Traktowanie konfiguracji jako magii",
        "solution": "Przejdź przez playwright.config.ts opcja po opcji i zapisz, po co jej używasz."
      }
    ]
  }
};
