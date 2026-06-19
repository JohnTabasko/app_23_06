import type { Lesson } from "../../../renderer/types";

export const lesson11_4: Lesson = {
  "id": "11.4",
  "moduleId": 11,
  "title": "Azure DevOps i inne platformy CI/CD",
  "duration": "105 min",
  "description": "Azure Pipelines, CircleCI, Bitbucket, cloud testing, BrowserStack/SauceLabs, matrix i cross-browser cloud.",
  "order": 4,
  "difficulty": "advanced",
  "tags": [
    "ci-cd",
    "playwright",
    "pipeline",
    "artifacts"
  ],
  "content": {
    "objective": "Po ukończeniu lekcji potrafisz zaprojektować pipeline dla tematu „Azure DevOps i inne platformy CI/CD”, który daje szybki feedback, publikuje artefakty diagnostyczne i bezpiecznie obsługuje konfigurację oraz sekrety.",
    "theory": "# Azure DevOps i inne platformy CI/CD\n\n## 1. Wspólne zasady ponad narzędziami\n\nGitHub Actions, GitLab, Jenkins, Azure DevOps i CircleCI różnią się składnią, ale zasady są podobne: deterministyczna instalacja, kontrolowane środowisko, sekrety, sharding, artefakty i quality gate.\n\n## 2. Azure Pipelines\n\nAzure używa YAML z jobs, stages i strategy matrix. Dobrze integruje się z test results i artifacts.\n\n## 3. CircleCI i parallelism\n\nCircleCI oferuje parallelism i mechanizmy dzielenia testów. W Playwright często wykorzystujemy sharding albo podział po plikach.\n\n## 4. Cloud testing\n\nBrowserStack i SauceLabs pozwalają uruchamiać testy na realnych przeglądarkach i urządzeniach. Powinny być używane tam, gdzie ryzyko uzasadnia koszt: release, krytyczne mobile, cross-browser.\n\n## 5. Podsumowanie\n\nNarzędzie CI jest mniej ważne niż zasady pipeline. Dobry tester potrafi przenieść architekturę jakości między platformami.\n",
    "codeExamples": [
      "trigger:\n  - main\n\njobs:\n  - job: e2e\n    pool: { vmImage: 'ubuntu-latest' }\n    strategy:\n      matrix:\n        chromium: { PROJECT: 'chromium' }\n        webkit: { PROJECT: 'webkit' }\n    steps:\n      - task: NodeTool@0\n        inputs: { versionSpec: '20.x' }\n      - script: npm ci\n      - script: npx playwright install --with-deps\n      - script: npx playwright test --project=$(PROJECT)\n      - publish: playwright-report\n        artifact: playwright-report\n",
      "# Strategia użycia cloud device farm\nPR: lokalne browsery + smoke\nNightly: cross-browser cloud\nRelease: real devices + krytyczne przepływy\n"
    ],
    "exercises": [
      {
        "id": "ex-11-4-1",
        "title": "Pipeline podstawowy",
        "description": "Dla tematu „Azure DevOps i inne platformy CI/CD” zaprojektuj pipeline: install, typecheck/lint, test, artifacts."
      },
      {
        "id": "ex-11-4-2",
        "title": "Smoke vs full",
        "description": "Podziel testy na szybki zestaw PR i pełną regresję nocną."
      },
      {
        "id": "ex-11-4-3",
        "title": "Artefakty",
        "description": "Dodaj publikację HTML, JUnit, trace i screenshotów nawet przy failed job."
      },
      {
        "id": "ex-11-4-4",
        "title": "Sekrety",
        "description": "Wskaż zmienne wrażliwe i opisz, jak przechowywać je w danej platformie CI."
      },
      {
        "id": "ex-11-4-5",
        "title": "Równoległość",
        "description": "Zaprojektuj matrix albo sharding i opisz wymagania izolacji danych."
      },
      {
        "id": "ex-11-4-6",
        "title": "Quality gate",
        "description": "Zdefiniuj warunki blokujące merge lub release."
      }
    ],
    "quiz": [
      {
        "id": "q11-4-1",
        "question": "Jaki jest główny cel CI dla testów Playwright?",
        "options": [
          "Szybka, powtarzalna i diagnostyczna informacja o jakości zmiany",
          "Uruchamianie losowych testów",
          "Ukrywanie błędów",
          "Zastąpienie review"
        ],
        "correctAnswer": 0,
        "explanation": "CI ma dostarczać wiarygodny sygnał decyzyjny dla zespołu."
      },
      {
        "id": "q11-4-2",
        "question": "Dlaczego publikujemy artefakty przy failed job?",
        "options": [
          "Bez nich diagnoza awarii w CI jest wolniejsza lub niemożliwa",
          "Bo zwiększają liczbę testów",
          "Bo zastępują asercje",
          "Nie należy ich publikować"
        ],
        "correctAnswer": 0,
        "explanation": "Trace i raport HTML są podstawą analizy nieudanego przebiegu."
      },
      {
        "id": "q11-4-3",
        "question": "Co oznacza matrix strategy?",
        "options": [
          "Uruchomienie jobów dla wielu konfiguracji, np. przeglądarek lub shardów",
          "Tabelę CSS",
          "Ręczny deploy",
          "Brak równoległości"
        ],
        "correctAnswer": 0,
        "explanation": "Matrix skaluje wykonanie przez kombinacje parametrów."
      },
      {
        "id": "q11-4-4",
        "question": "Kiedy sharding ma sens?",
        "options": [
          "Gdy suite jest duża i testy są niezależne",
          "Gdy testy współdzielą dane",
          "Dla jednego testu",
          "Zamiast cleanupu"
        ],
        "correctAnswer": 0,
        "explanation": "Sharding wymaga niezależnych testów i izolowanych danych."
      },
      {
        "id": "q11-4-5",
        "question": "Co powinien zawierać quality gate?",
        "options": [
          "Warunki pass/fail powiązane z ryzykiem, np. smoke 100%, brak critical failures",
          "Wyłącznie czas zegara",
          "Sekret produkcyjny",
          "Brak kryteriów"
        ],
        "correctAnswer": 0,
        "explanation": "Quality gate zamienia wymagania jakościowe w decyzję pipeline."
      },
      {
        "id": "q11-4-6",
        "question": "Dlaczego cache bywa ryzykowny?",
        "options": [
          "Niepoprawny klucz cache może użyć starych zależności",
          "Bo zawsze spowalnia",
          "Bo usuwa raport",
          "Bo zastępuje npm ci"
        ],
        "correctAnswer": 0,
        "explanation": "Cache musi być powiązany z lockfile i wersją środowiska."
      },
      {
        "id": "q11-4-7",
        "question": "Jak traktować flaky test w CI?",
        "options": [
          "Jako defekt wymagający klasyfikacji i naprawy",
          "Jako normalny stan bez reakcji",
          "Jako powód do usunięcia CI",
          "Jako sekret"
        ],
        "correctAnswer": 0,
        "explanation": "Flaky test niszczy zaufanie do pipeline."
      },
      {
        "id": "q11-4-8",
        "question": "Najważniejsza zasada lekcji „Azure DevOps i inne platformy CI/CD” to:",
        "options": [
          "Pipeline ma skracać drogę od zmiany do decyzji bez utraty diagnostyki",
          "Pipeline powinien być jak najdłuższy",
          "Niepotrzebne są raporty",
          "Sekrety można commitować"
        ],
        "correctAnswer": 0,
        "explanation": "CI/CD jest systemem informacji o jakości."
      }
    ],
    "references": [
      {
        "title": "Playwright CI",
        "url": "https://playwright.dev/docs/ci",
        "description": "Oficjalne zalecenia uruchamiania Playwright w CI."
      },
      {
        "title": "GitHub Actions",
        "url": "https://docs.github.com/en/actions",
        "description": "Dokumentacja workflow, matrix, artifacts, cache i secrets."
      },
      {
        "title": "GitLab CI/CD",
        "url": "https://docs.gitlab.com/ee/ci/",
        "description": "Dokumentacja stages, jobs, artifacts, cache, pages i parallel."
      },
      {
        "title": "Jenkins Pipeline",
        "url": "https://www.jenkins.io/doc/book/pipeline/",
        "description": "Dokumentacja Jenkinsfile i pipeline declarative."
      }
    ],
    "tipsAndTricks": [
      "Pipeline jest częścią produktu testowego: powinien być szybki, powtarzalny, diagnostyczny i bezpieczny.",
      "Najpierw optymalizuj feedback dla PR, dopiero potem pełną regresję.",
      "Artefakty po porażce są obowiązkowe: raport HTML, JUnit, trace, screenshoty i logi.",
      "Cache i sharding przyspieszają dopiero wtedy, gdy dane i środowisko są izolowane."
    ],
    "commonMistakes": [
      {
        "mistake": "Pipeline uruchamia pełną regresję przy każdym małym PR",
        "solution": "Podziel testy na smoke, affected/critical, nightly i release."
      },
      {
        "mistake": "Brak artefaktów po failed job",
        "solution": "Publikuj raporty zawsze, także przy porażce, używając warunku always/when: always."
      },
      {
        "mistake": "Sekrety w YAML lub logach",
        "solution": "Używaj secrets/variables platformy i redakcji logów."
      },
      {
        "mistake": "Sharding bez stabilnych danych",
        "solution": "Najpierw zapewnij izolację użytkowników, tenantów i cleanup."
      }
    ]
  }
};
