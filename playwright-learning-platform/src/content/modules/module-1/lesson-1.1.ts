import type { Lesson } from '../../../renderer/types';

export const lesson1_1: Lesson = {
  "id": "1.1",
  "moduleId": 1,
  "title": "Czym jest Playwright?",
  "duration": "90 min",
  "description": "Historia, architektura, filozofia i ekosystem Playwright oraz jego miejsce w nowoczesnej automatyzacji testów.",
  "order": 1,
  "difficulty": "beginner",
  "tags": [
    "playwright",
    "introduction",
    "architecture",
    "e2e",
    "automation"
  ],
  "content": {
    "objective": "Po ukończeniu lekcji rozumiesz, czym jest Playwright, jakie problemy rozwiązuje, jak różni się od starszych narzędzi automatyzacji i dlaczego jego architektura sprzyja stabilnym testom full stack.",
    "theory": "# Czym jest Playwright?\n\n## 1. Wprowadzenie\n\nPlaywright jest nowoczesnym narzędziem do automatyzacji przeglądarek i testów end-to-end. Pozwala sterować Chromium, Firefoxem i WebKitem przez spójne API, a jednocześnie dostarcza własny test runner, asercje, raporty, trace viewer, obsługę wielu projektów, urządzeń mobilnych i kontekstów przeglądarki.\n\nNie jest jedynie biblioteką do „klikania po stronie”. Dobrze używany Playwright staje się częścią strategii jakości: sprawdza krytyczne przepływy użytkownika, integruje się z API, pomaga diagnozować awarie i działa w CI jako bramka jakości.\n\n## 2. Problem, który rozwiązuje Playwright\n\nStarsze narzędzia automatyzacji często wymagały ręcznego czekania, kruchej synchronizacji i pracy z niestabilnymi selektorami. Playwright powstał z myślą o tym, aby testy webowe były bardziej deterministyczne. Jego najważniejsze cechy to:\n\n- automatyczne oczekiwanie na elementy i warunki akcji;\n- izolowane konteksty przeglądarki;\n- obsługa wielu silników przeglądarek;\n- wbudowane trace, screenshoty i video;\n- asercje zaprojektowane z myślą o retry;\n- test runner gotowy do pracy równoległej i CI.\n\n## 3. Architektura mentalna\n\nNajważniejsze pojęcia Playwrighta to:\n\n- **browser** — proces przeglądarki;\n- **browser context** — izolowana sesja, przypominająca osobny profil użytkownika;\n- **page** — pojedyncza karta;\n- **locator** — opis elementu, który Playwright rozwiązuje dopiero w momencie akcji;\n- **test** — scenariusz uruchamiany przez runner;\n- **expect** — asercja z inteligentnym oczekiwaniem.\n\nZrozumienie tych pojęć chroni przed wieloma błędami. Na przykład izolacja przez context pozwala testować dwóch użytkowników bez konfliktu cookies, a locator jest stabilniejszy niż jednorazowo znaleziony element.\n\n## 4. Playwright a Selenium i Cypress\n\nNie ma narzędzia najlepszego zawsze. Selenium jest standardem wieloletnim i działa w wielu językach. Cypress oferuje świetne doświadczenie developerskie w aplikacjach frontendowych. Playwright wyróżnia się połączeniem szybkości, izolacji, wieloprzeglądarkowości i narzędzi diagnostycznych. Dla testera full stack szczególnie ważne jest to, że Playwright wygodnie łączy UI, API requesty i pracę w CI.\n\n## 5. Case study: migracja testów logowania\n\nZespół ma test Selenium, który często pada na logowaniu. Przyczyną jest ręczne czekanie na element i współdzielona sesja użytkownika. Po migracji do Playwright test używa `getByRole`, izolowanego contextu i `expect(...).toBeVisible()`. Znika większość losowych timeoutów, a trace pozwala szybko diagnozować realne błędy.\n\n## 6. Kiedy Playwright nie wystarczy?\n\nPlaywright nie zastępuje testów jednostkowych, kontraktowych, wydajnościowych ani bezpieczeństwa. Nie powinien być używany do sprawdzania każdej reguły biznesowej przez UI. Jego naturalne miejsce to krytyczne przepływy użytkownika, testy integrujące wiele warstw oraz scenariusze, w których realizm przeglądarki ma znaczenie.\n\n## 7. Podsumowanie\n\nPlaywright jest narzędziem bardzo silnym, ale jego wartość zależy od sposobu użycia. Stabilne testy wymagają zrozumienia architektury, lokatorów, izolacji, danych i diagnostyki. Ta lekcja jest fundamentem dalszej pracy: nie uczymy się tylko API narzędzia, lecz sposobu myślenia o automatyzacji webowej.\n",
    "codeExamples": [
      "import { test, expect } from '@playwright/test';\n\ntest('użytkownik widzi stronę główną aplikacji', async ({ page }) => {\n  await page.goto('/');\n  await expect(page.getByRole('main')).toBeVisible();\n});\n",
      "// Izolowane konteksty pozwalają testować dwóch użytkowników.\nconst adminContext = await browser.newContext({ storageState: 'admin.json' });\nconst userContext = await browser.newContext({ storageState: 'user.json' });\n\nconst adminPage = await adminContext.newPage();\nconst userPage = await userContext.newPage();\n"
    ],
    "exercises": [
      {
        "id": "ex-1-1-1",
        "title": "Notatka koncepcyjna",
        "description": "Wyjaśnij własnymi słowami temat „Czym jest Playwright?” i wskaż, jakie ryzyko rozwiązuje w projekcie testowym."
      },
      {
        "id": "ex-1-1-2",
        "title": "Minimalny przykład",
        "description": "Przygotuj najprostszy działający przykład kodu lub konfiguracji i opisz każdy jego fragment komentarzem."
      },
      {
        "id": "ex-1-1-3",
        "title": "Wariant profesjonalny",
        "description": "Rozbuduj przykład o diagnostykę, czytelne nazwy, obsługę konfiguracji albo stabilne lokatory."
      },
      {
        "id": "ex-1-1-4",
        "title": "Antywzorzec",
        "description": "Zapisz przykład błędnego podejścia do tego tematu i wyjaśnij, dlaczego będzie problematyczny w CI."
      },
      {
        "id": "ex-1-1-5",
        "title": "Checklist review",
        "description": "Ułóż krótką checklistę code review dla tego zagadnienia."
      },
      {
        "id": "ex-1-1-6",
        "title": "Połączenie z praktyką",
        "description": "Wskaż, jak ten temat wpływa na stabilność, wydajność albo diagnostykę testów w realnym projekcie."
      }
    ],
    "quiz": [
      {
        "id": "q1-1-1",
        "question": "Jaki jest najważniejszy cel lekcji „Czym jest Playwright?”?",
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
        "id": "q1-1-2",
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
        "id": "q1-1-3",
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
        "id": "q1-1-4",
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
        "id": "q1-1-5",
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
        "id": "q1-1-6",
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
        "id": "q1-1-7",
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
        "id": "q1-1-8",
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
