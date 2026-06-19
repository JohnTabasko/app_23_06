import type { Lesson } from "../../../renderer/types";

export const lesson10_1: Lesson = {
  "id": "10.1",
  "moduleId": 10,
  "title": "Raportowanie wbudowane",
  "duration": "90 min",
  "description": "HTML, JSON, JUnit, GitHub, List, Dot, Line, Blob reporters oraz attachments.",
  "order": 1,
  "difficulty": "intermediate",
  "tags": [
    "reporting",
    "analytics",
    "playwright",
    "ci"
  ],
  "content": {
    "objective": "Po ukończeniu lekcji potrafisz zaprojektować raportowanie dla tematu „Raportowanie wbudowane” tak, aby wspierało diagnozę, decyzje zespołu i jakość procesu CI/CD.",
    "theory": "# Raportowanie wbudowane\n\n## 1. Raport jako produkt uboczny testu\n\nTest bez raportu jest sygnałem jednorazowym. Raport zamienia wynik w informację możliwą do przekazania, przeanalizowania i zarchiwizowania. Playwright oferuje kilka reporterów, ponieważ różni odbiorcy potrzebują różnych formatów.\n\n## 2. HTML reporter\n\nHTML report jest przeznaczony dla ludzi. Pokazuje strukturę testów, statusy, błędy, kroki, trace i screenshoty. Jest świetny do analizy pojedynczej awarii oraz do przeglądu wyników lokalnych.\n\n## 3. JUnit i JSON\n\nJUnit XML jest formatem dla CI. JSON jest formatem dla dalszej analityki. Jeżeli chcesz budować dashboard, liczyć flaky rate albo analizować trendy, potrzebujesz danych maszynowych.\n\n## 4. GitHub reporter\n\nGitHub reporter dodaje adnotacje w PR, skracając drogę od awarii do pliku i linii. To użyteczne w code review.\n\n## 5. Blob reporter\n\nBlob reporter jest potrzebny przy shardingu i łączeniu raportów z wielu maszyn. Pozwala zbudować jeden raport z wielu części pipeline’u.\n\n## 6. Attachments\n\nAttachmenty są sercem diagnostyki: screenshot, trace, log, response JSON, correlation ID. Dobrze dobrany attachment potrafi oszczędzić godziny reprodukcji.\n\n## 7. Podsumowanie\n\nReporter wybieramy według odbiorcy. Człowiek potrzebuje HTML, CI potrzebuje JUnit, analityka potrzebuje JSON, a sharding potrzebuje blobów.\n",
    "codeExamples": [
      "export default defineConfig({\n  reporter: [\n    ['html', { open: 'never', outputFolder: 'playwright-report' }],\n    ['junit', { outputFile: 'test-results/junit.xml' }],\n    ['json', { outputFile: 'test-results/results.json' }],\n    ['github'],\n  ],\n});\n",
      "await testInfo.attach('api-response.json', {\n  body: JSON.stringify(responseBody, null, 2),\n  contentType: 'application/json',\n});\n"
    ],
    "exercises": [
      {
        "id": "ex-10-1-1",
        "title": "Raport dla odbiorcy",
        "description": "Dla tematu „Raportowanie wbudowane” zaprojektuj raport dla developera, QA leada i managera."
      },
      {
        "id": "ex-10-1-2",
        "title": "Artefakty awarii",
        "description": "Dodaj listę artefaktów potrzebnych do diagnozy failed testu w CI."
      },
      {
        "id": "ex-10-1-3",
        "title": "Format maszynowy",
        "description": "Opisz, jak JSON/JUnit może zasilić pipeline, dashboard lub quality gate."
      },
      {
        "id": "ex-10-1-4",
        "title": "Metryki trendu",
        "description": "Zdefiniuj metryki pass rate, flaky rate, duration p95 i liczbę testów krytycznych."
      },
      {
        "id": "ex-10-1-5",
        "title": "Alert",
        "description": "Przygotuj treść alertu Slack/Teams dla awarii smoke suite."
      },
      {
        "id": "ex-10-1-6",
        "title": "Review raportowania",
        "description": "Ułóż checklistę sprawdzającą, czy raport pomaga w decyzji i diagnozie."
      }
    ],
    "quiz": [
      {
        "id": "q10-1-1",
        "question": "Jaki jest główny cel raportu testowego?",
        "options": [
          "Dostarczyć informacji potrzebnej do decyzji i diagnozy",
          "Zająć jak najwięcej miejsca",
          "Ukryć błędy",
          "Zastąpić testy"
        ],
        "correctAnswer": 0,
        "explanation": "Raport ma skracać drogę od wyniku testu do działania."
      },
      {
        "id": "q10-1-2",
        "question": "Dlaczego warto mieć JUnit w CI?",
        "options": [
          "CI potrafi interpretować wyniki i pokazywać je w interfejsie",
          "Bo JUnit robi screenshoty",
          "Bo zastępuje HTML",
          "Bo ukrywa flaky"
        ],
        "correctAnswer": 0,
        "explanation": "JUnit XML jest standardowym formatem maszynowym dla wyników testów."
      },
      {
        "id": "q10-1-3",
        "question": "Kiedy HTML report jest szczególnie przydatny?",
        "options": [
          "Do lokalnej i zespołowej analizy kroków, trace i screenshotów",
          "Do zastąpienia wszystkich metryk",
          "Do ukrycia logów",
          "Tylko dla managerów"
        ],
        "correctAnswer": 0,
        "explanation": "HTML report jest czytelny dla ludzi i wspiera analizę awarii."
      },
      {
        "id": "q10-1-4",
        "question": "Co oznacza flaky rate?",
        "options": [
          "Odsetek testów o niestabilnym wyniku",
          "Średnią długość nazwy testu",
          "Liczbę screenshotów",
          "Liczbę tagów"
        ],
        "correctAnswer": 0,
        "explanation": "Flaky rate jest kluczową metryką zdrowia suite."
      },
      {
        "id": "q10-1-5",
        "question": "Co powinien zawierać alert po awarii?",
        "options": [
          "Zakres wpływu, właściciela, środowisko i link do raportu",
          "Tylko słowo failed",
          "Brak linków",
          "Sekrety"
        ],
        "correctAnswer": 0,
        "explanation": "Alert ma prowadzić do działania, nie tylko przeszkadzać."
      },
      {
        "id": "q10-1-6",
        "question": "Po co custom reporter?",
        "options": [
          "Aby wysłać lub przekształcić wyniki w specyficzny dla zespołu sposób",
          "Aby uniknąć asercji",
          "Aby zastąpić Playwright",
          "Aby usunąć trace"
        ],
        "correctAnswer": 0,
        "explanation": "Custom reporter integruje wyniki z narzędziami i procesem organizacji."
      },
      {
        "id": "q10-1-7",
        "question": "Co jest ryzykiem executive summary?",
        "options": [
          "Nadmierne uproszczenie bez linku do danych źródłowych",
          "Zbyt jasny wykres",
          "Link do raportu",
          "Podsumowanie trendu"
        ],
        "correctAnswer": 0,
        "explanation": "Podsumowanie musi być krótkie, ale weryfikowalne."
      },
      {
        "id": "q10-1-8",
        "question": "Najważniejsza zasada lekcji „Raportowanie wbudowane” to:",
        "options": [
          "Raportowanie jest elementem diagnostyki i zarządzania jakością",
          "Raport jest dekoracją",
          "Wystarczy pass/fail",
          "Metryki nie są potrzebne"
        ],
        "correctAnswer": 0,
        "explanation": "Raporty i analityka zamieniają testy w użyteczną informację."
      }
    ],
    "references": [
      {
        "title": "Playwright Reporters",
        "url": "https://playwright.dev/docs/test-reporters",
        "description": "Oficjalna dokumentacja reporterów wbudowanych i niestandardowych."
      },
      {
        "title": "Playwright Trace Viewer",
        "url": "https://playwright.dev/docs/trace-viewer",
        "description": "Trace jako podstawowy artefakt diagnostyczny raportu."
      },
      {
        "title": "Allure Report",
        "url": "https://allurereport.org/docs/playwright/",
        "description": "Dokumentacja integracji Allure z Playwright."
      },
      {
        "title": "JUnit XML Format",
        "url": "https://llg.cubic.org/docs/junit/",
        "description": "Opis formatu JUnit XML używanego przez wiele systemów CI."
      }
    ],
    "tipsAndTricks": [
      "Raport ma służyć decyzji: naprawić, zignorować, powtórzyć, eskalować albo wdrożyć.",
      "Inny raport jest potrzebny programiście, inny liderowi technicznemu, a inny biznesowi.",
      "Artefakty z awarii są cenniejsze niż raport sukcesu; dbaj o trace, screenshoty, video i logi.",
      "Metryki testów bez trendu historycznego szybko tracą kontekst."
    ],
    "commonMistakes": [
      {
        "mistake": "Raport zawiera wyłącznie pass/fail",
        "solution": "Dodaj kroki, załączniki, trace, właściciela, ryzyko i linki do wymagań."
      },
      {
        "mistake": "Brak JUnit/JSON w CI",
        "solution": "Publikuj format maszynowy dla pipeline’u i format czytelny dla ludzi."
      },
      {
        "mistake": "Alert bez kontekstu",
        "solution": "Wysyłaj właściciela, środowisko, link do raportu, liczbę failed/flaky i najważniejsze artefakty."
      },
      {
        "mistake": "Metryki bez quality gate",
        "solution": "Zdefiniuj progi dla flaky rate, pass rate, czasu suite i krytycznych testów."
      }
    ]
  }
};
