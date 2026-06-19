import type { Lesson } from "../../../renderer/types";

export const lesson11_1: Lesson = {
  "id": "11.1",
  "moduleId": 11,
  "title": "GitHub Actions Integration",
  "duration": "105 min",
  "description": "Workflows, matrix strategy, sharding, cache, artifacts, secrets, PR comments i scheduled runs.",
  "order": 1,
  "difficulty": "advanced",
  "tags": [
    "ci-cd",
    "playwright",
    "pipeline",
    "artifacts"
  ],
  "content": {
    "objective": "Po ukończeniu lekcji potrafisz zaprojektować pipeline dla tematu „GitHub Actions Integration”, który daje szybki feedback, publikuje artefakty diagnostyczne i bezpiecznie obsługuje konfigurację oraz sekrety.",
    "theory": "# GitHub Actions Integration\n\n## 1. Workflow jako bramka jakości\n\nGitHub Actions pozwala przenieść testy z komputera autora do powtarzalnego procesu zespołowego. Workflow powinien odpowiadać na pytanie: czy ta zmiana może zostać bezpiecznie zmergowana? Dlatego obejmuje instalację, lint/typecheck, testy, raporty i artefakty.\n\n## 2. Matrix i sharding\n\nMatrix pozwala uruchomić testy dla różnych przeglądarek, środowisk lub shardów. Sharding dzieli suite na części. Razem skracają czas wykonania, ale wymagają izolacji danych i poprawnego łączenia raportów.\n\n## 3. Cache\n\nCache npm i przeglądarek Playwright potrafi skrócić pipeline. Klucz cache powinien zależeć od lockfile i wersji systemu, aby uniknąć starych zależności.\n\n## 4. Artifacts i secrets\n\nRaporty publikuj zawsze, również przy porażce. Sekrety przechowuj w GitHub Secrets, nigdy w YAML. Zadbaj, aby logi nie drukowały tokenów.\n\n## 5. Podsumowanie\n\nDobry workflow GitHub Actions jest szybki dla PR, dokładny dla release i bogaty diagnostycznie dla awarii.\n",
    "codeExamples": [
      "name: e2e\non: [pull_request]\njobs:\n  test:\n    runs-on: ubuntu-latest\n    strategy:\n      fail-fast: false\n      matrix:\n        shard: [1, 2, 3, 4]\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-node@v4\n        with: { node-version: 20, cache: 'npm' }\n      - run: npm ci\n      - run: npx playwright install --with-deps\n      - run: npx playwright test --shard=${{ matrix.shard }}/4\n      - uses: actions/upload-artifact@v4\n        if: always()\n        with:\n          name: playwright-report-${{ matrix.shard }}\n          path: playwright-report\n",
      "# Zestawy uruchomień\npull_request: smoke + affected tests\nschedule nightly: full regression\nworkflow_dispatch: manual release verification\n"
    ],
    "exercises": [
      {
        "id": "ex-11-1-1",
        "title": "Pipeline podstawowy",
        "description": "Dla tematu „GitHub Actions Integration” zaprojektuj pipeline: install, typecheck/lint, test, artifacts."
      },
      {
        "id": "ex-11-1-2",
        "title": "Smoke vs full",
        "description": "Podziel testy na szybki zestaw PR i pełną regresję nocną."
      },
      {
        "id": "ex-11-1-3",
        "title": "Artefakty",
        "description": "Dodaj publikację HTML, JUnit, trace i screenshotów nawet przy failed job."
      },
      {
        "id": "ex-11-1-4",
        "title": "Sekrety",
        "description": "Wskaż zmienne wrażliwe i opisz, jak przechowywać je w danej platformie CI."
      },
      {
        "id": "ex-11-1-5",
        "title": "Równoległość",
        "description": "Zaprojektuj matrix albo sharding i opisz wymagania izolacji danych."
      },
      {
        "id": "ex-11-1-6",
        "title": "Quality gate",
        "description": "Zdefiniuj warunki blokujące merge lub release."
      }
    ],
    "quiz": [
      {
        "id": "q11-1-1",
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
        "id": "q11-1-2",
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
        "id": "q11-1-3",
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
        "id": "q11-1-4",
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
        "id": "q11-1-5",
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
        "id": "q11-1-6",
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
        "id": "q11-1-7",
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
        "id": "q11-1-8",
        "question": "Najważniejsza zasada lekcji „GitHub Actions Integration” to:",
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
