import type { Lesson } from "../../../renderer/types";

export const lesson11_3: Lesson = {
  "id": "11.3",
  "moduleId": 11,
  "title": "Jenkins Integration",
  "duration": "105 min",
  "description": "Jenkinsfile, Declarative Pipeline, parallel stages, JUnit, HTML Publisher, Docker agent i post actions.",
  "order": 3,
  "difficulty": "advanced",
  "tags": [
    "ci-cd",
    "playwright",
    "pipeline",
    "artifacts"
  ],
  "content": {
    "objective": "Po ukończeniu lekcji potrafisz zaprojektować pipeline dla tematu „Jenkins Integration”, który daje szybki feedback, publikuje artefakty diagnostyczne i bezpiecznie obsługuje konfigurację oraz sekrety.",
    "theory": "# Jenkins Integration\n\n## 1. Jenkins jako elastyczna, ale wymagająca platforma\n\nJenkins daje ogromną kontrolę nad pipeline, ale wymaga dyscypliny. Jenkinsfile powinien być wersjonowany, czytelny i możliwie deklaratywny. Testy Playwright najlepiej uruchamiać w kontrolowanym obrazie Docker, aby uniknąć różnic środowiskowych.\n\n## 2. Stages i post actions\n\nPipeline powinien mieć etapy: checkout, install, test, publish. `post { always { ... } }` jest kluczowe do publikacji raportów niezależnie od wyniku.\n\n## 3. Parallel stages\n\nJenkins pozwala uruchamiać przeglądarki lub shardy równolegle. Wymaga to świadomego zbierania artefaktów i izolacji workspace.\n\n## 4. Podsumowanie\n\nW Jenkins największą wartość daje jawna kontrola środowiska i niezawodna publikacja wyników.\n",
    "codeExamples": [
      "pipeline {\n  agent { docker { image 'mcr.microsoft.com/playwright:v1.50.0-jammy' } }\n  stages {\n    stage('Install') { steps { sh 'npm ci' } }\n    stage('Test') { steps { sh 'npx playwright test' } }\n  }\n  post {\n    always {\n      junit 'test-results/junit.xml'\n      archiveArtifacts artifacts: 'playwright-report/**', allowEmptyArchive: true\n    }\n  }\n}\n",
      "parallel(\n  chromium: { sh 'npx playwright test --project=chromium' },\n  webkit: { sh 'npx playwright test --project=webkit' }\n)\n"
    ],
    "exercises": [
      {
        "id": "ex-11-3-1",
        "title": "Pipeline podstawowy",
        "description": "Dla tematu „Jenkins Integration” zaprojektuj pipeline: install, typecheck/lint, test, artifacts."
      },
      {
        "id": "ex-11-3-2",
        "title": "Smoke vs full",
        "description": "Podziel testy na szybki zestaw PR i pełną regresję nocną."
      },
      {
        "id": "ex-11-3-3",
        "title": "Artefakty",
        "description": "Dodaj publikację HTML, JUnit, trace i screenshotów nawet przy failed job."
      },
      {
        "id": "ex-11-3-4",
        "title": "Sekrety",
        "description": "Wskaż zmienne wrażliwe i opisz, jak przechowywać je w danej platformie CI."
      },
      {
        "id": "ex-11-3-5",
        "title": "Równoległość",
        "description": "Zaprojektuj matrix albo sharding i opisz wymagania izolacji danych."
      },
      {
        "id": "ex-11-3-6",
        "title": "Quality gate",
        "description": "Zdefiniuj warunki blokujące merge lub release."
      }
    ],
    "quiz": [
      {
        "id": "q11-3-1",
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
        "id": "q11-3-2",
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
        "id": "q11-3-3",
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
        "id": "q11-3-4",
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
        "id": "q11-3-5",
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
        "id": "q11-3-6",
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
        "id": "q11-3-7",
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
        "id": "q11-3-8",
        "question": "Najważniejsza zasada lekcji „Jenkins Integration” to:",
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
