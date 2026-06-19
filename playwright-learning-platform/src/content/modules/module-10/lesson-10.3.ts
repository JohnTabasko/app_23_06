import type { Lesson } from "../../../renderer/types";

export const lesson10_3: Lesson = {
  "id": "10.3",
  "moduleId": 10,
  "title": "Analityka testów i metryki",
  "duration": "90 min",
  "description": "Metrics collection, pass rate, flaky rate, p95 duration, Grafana, trend analysis i health suite.",
  "order": 3,
  "difficulty": "intermediate",
  "tags": [
    "reporting",
    "analytics",
    "playwright",
    "ci"
  ],
  "content": {
    "objective": "Po ukończeniu lekcji potrafisz zaprojektować raportowanie dla tematu „Analityka testów i metryki” tak, aby wspierało diagnozę, decyzje zespołu i jakość procesu CI/CD.",
    "theory": "# Analityka testów i metryki\n\n## 1. Suite testowa jako system\n\nDuża suite testowa ma swoje zdrowie: czas wykonania, stabilność, flaky rate, awarie według obszarów, koszt retry, trendy. Bez metryk zespół reaguje dopiero, gdy pipeline staje się nieznośnie wolny lub niewiarygodny.\n\n## 2. Kluczowe metryki\n\nNajważniejsze metryki to pass rate, fail rate, flaky rate, retry count, p95 czasu testów, czas całej suite, liczba testów krytycznych, najczęstsze przyczyny awarii i czas do naprawy.\n\n## 3. Trend zamiast punktu\n\nPojedynczy wynik bywa przypadkowy. Trend pokazuje, czy jakość suite się poprawia, czy degraduje. Jeśli czas wykonania rośnie o 10% tygodniowo, problem trzeba rozwiązać zanim pipeline stanie się blokadą.\n\n## 4. Dashboardy\n\nDashboard testów powinien być prosty: stabilność, czas, flaky, krytyczne awarie, top failing tests. Zbyt wiele wykresów tworzy szum.\n\n## 5. Podsumowanie\n\nAnalityka testów pozwala zarządzać frameworkiem jak produktem. Bez metryk nie wiemy, czy suite jest zdrowa.\n",
    "codeExamples": [
      "type TestRunMetrics = {\n  runId: string;\n  passed: number;\n  failed: number;\n  flaky: number;\n  durationMs: number;\n};\n\nfunction passRate(m: TestRunMetrics) {\n  return m.passed / (m.passed + m.failed + m.flaky);\n}\n",
      "// p95 czasu testów — pseudokod\nconst sorted = durationsMs.toSorted((a, b) => a - b);\nconst p95 = sorted[Math.floor(sorted.length * 0.95)];\n"
    ],
    "exercises": [
      {
        "id": "ex-10-3-1",
        "title": "Raport dla odbiorcy",
        "description": "Dla tematu „Analityka testów i metryki” zaprojektuj raport dla developera, QA leada i managera."
      },
      {
        "id": "ex-10-3-2",
        "title": "Artefakty awarii",
        "description": "Dodaj listę artefaktów potrzebnych do diagnozy failed testu w CI."
      },
      {
        "id": "ex-10-3-3",
        "title": "Format maszynowy",
        "description": "Opisz, jak JSON/JUnit może zasilić pipeline, dashboard lub quality gate."
      },
      {
        "id": "ex-10-3-4",
        "title": "Metryki trendu",
        "description": "Zdefiniuj metryki pass rate, flaky rate, duration p95 i liczbę testów krytycznych."
      },
      {
        "id": "ex-10-3-5",
        "title": "Alert",
        "description": "Przygotuj treść alertu Slack/Teams dla awarii smoke suite."
      },
      {
        "id": "ex-10-3-6",
        "title": "Review raportowania",
        "description": "Ułóż checklistę sprawdzającą, czy raport pomaga w decyzji i diagnozie."
      }
    ],
    "quiz": [
      {
        "id": "q10-3-1",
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
        "id": "q10-3-2",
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
        "id": "q10-3-3",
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
        "id": "q10-3-4",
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
        "id": "q10-3-5",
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
        "id": "q10-3-6",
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
        "id": "q10-3-7",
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
        "id": "q10-3-8",
        "question": "Najważniejsza zasada lekcji „Analityka testów i metryki” to:",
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
