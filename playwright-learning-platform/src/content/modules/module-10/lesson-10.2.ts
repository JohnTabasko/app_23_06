import type { Lesson } from "../../../renderer/types";

export const lesson10_2: Lesson = {
  "id": "10.2",
  "moduleId": 10,
  "title": "Niestandardowe reporters",
  "duration": "90 min",
  "description": "Custom reporter interface, Slack/Teams webhook, CSV/JSON/Markdown output i integracje wewnętrzne.",
  "order": 2,
  "difficulty": "intermediate",
  "tags": [
    "reporting",
    "analytics",
    "playwright",
    "ci"
  ],
  "content": {
    "objective": "Po ukończeniu lekcji potrafisz zaprojektować raportowanie dla tematu „Niestandardowe reporters” tak, aby wspierało diagnozę, decyzje zespołu i jakość procesu CI/CD.",
    "theory": "# Niestandardowe reporters\n\n## 1. Kiedy wbudowany reporter nie wystarcza?\n\nWbudowane reportery pokrywają większość potrzeb, ale organizacje często mają własne procesy: Slack alerty, Teams, wewnętrzne dashboardy, CSV dla analityków, Markdown do komentarza w PR. Custom reporter pozwala przekształcić wynik testów w format oczekiwany przez zespół.\n\n## 2. Reporter jako adapter procesu\n\nCustom reporter nie powinien zawierać logiki testowej. Jest adapterem: odbiera zdarzenia runnera i wysyła podsumowanie dalej. Powinien być odporny na błędy sieci, nie powinien blokować całego pipeline’u bez powodu i nie powinien logować sekretów.\n\n## 3. Zakres informacji\n\nDobry custom reporter wysyła: środowisko, branch, commit, pass/fail, failed tests, flaky tests, link do raportu, właściciela i czas trwania. Nie wysyła pełnych trace ani wrażliwych danych w treści alertu.\n\n## 4. Podsumowanie\n\nNiestandardowy reporter ma sens, gdy łączy wyniki testów z realnym procesem decyzyjnym zespołu.\n",
    "codeExamples": [
      "import type { Reporter, FullResult, TestCase, TestResult } from '@playwright/test/reporter';\n\nclass SummaryReporter implements Reporter {\n  private failed: string[] = [];\n\n  onTestEnd(test: TestCase, result: TestResult) {\n    if (result.status !== 'passed') this.failed.push(test.titlePath().join(' › '));\n  }\n\n  async onEnd(result: FullResult) {\n    console.log(JSON.stringify({ status: result.status, failed: this.failed }, null, 2));\n  }\n}\n\nexport default SummaryReporter;\n",
      "// Alert powinien zawierać link, nie cały raport.\nconst message = {\n  text: `Smoke failed on staging. Failed: ${failedCount}. Report: ${reportUrl}`,\n};\n"
    ],
    "exercises": [
      {
        "id": "ex-10-2-1",
        "title": "Raport dla odbiorcy",
        "description": "Dla tematu „Niestandardowe reporters” zaprojektuj raport dla developera, QA leada i managera."
      },
      {
        "id": "ex-10-2-2",
        "title": "Artefakty awarii",
        "description": "Dodaj listę artefaktów potrzebnych do diagnozy failed testu w CI."
      },
      {
        "id": "ex-10-2-3",
        "title": "Format maszynowy",
        "description": "Opisz, jak JSON/JUnit może zasilić pipeline, dashboard lub quality gate."
      },
      {
        "id": "ex-10-2-4",
        "title": "Metryki trendu",
        "description": "Zdefiniuj metryki pass rate, flaky rate, duration p95 i liczbę testów krytycznych."
      },
      {
        "id": "ex-10-2-5",
        "title": "Alert",
        "description": "Przygotuj treść alertu Slack/Teams dla awarii smoke suite."
      },
      {
        "id": "ex-10-2-6",
        "title": "Review raportowania",
        "description": "Ułóż checklistę sprawdzającą, czy raport pomaga w decyzji i diagnozie."
      }
    ],
    "quiz": [
      {
        "id": "q10-2-1",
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
        "id": "q10-2-2",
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
        "id": "q10-2-3",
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
        "id": "q10-2-4",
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
        "id": "q10-2-5",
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
        "id": "q10-2-6",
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
        "id": "q10-2-7",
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
        "id": "q10-2-8",
        "question": "Najważniejsza zasada lekcji „Niestandardowe reporters” to:",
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
