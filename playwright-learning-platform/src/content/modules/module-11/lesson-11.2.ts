import type { Lesson } from "../../../renderer/types";
export const lesson11_2: Lesson = {
  id: "11.2", moduleId: 11, title: "GitLab CI/CD Integration", duration: "90 min",
  description: ".gitlab-ci.yml, stages, cache, parallel, artifacts, GitLab Pages, MR pipelines", order: 2, difficulty: "advanced", tags: ["GitLab","CI/CD","stages","parallel","artifacts","pages","cache"],
  content: {
    objective: `Po lekcji: tworzysz .gitlab-ci.yml z stages, cache, parallel execution, artifacts, JUnit reports, GitLab Pages hosting.`,
    theory: `# 11.2: GitLab CI/CD Integration

## Dlaczego GitLab CI?

GitLab ma wbudowany CI/CD bez potrzeby zewnętrznych narzędzi. \`parallel\` pozwala na natywne shardowanie, \`needs\` tworzy DAG (Directed Acyclic Graph) dla optymalnej kolejności jobów, a GitLab Pages hostuje raporty HTML za darmo.

## .gitlab-ci.yml — struktura

\`\`\`yaml
stages:
  - install
  - test
  - report

cache:
  key: $CI_COMMIT_REF_SLUG
  paths:
    - node_modules/
    - pw-browsers/

install:
  stage: install
  image: node:20
  script:
    - npm ci
    - npx playwright install --with-deps chromium
  artifacts:
    paths: [node_modules/, pw-browsers/]

test:
  stage: test
  image: mcr.microsoft.com/playwright:v1.60.0-focal
  needs: [install]          # DAG — czeka na install
  parallel: 4               # 4 równoległe joby!
  script:
    - npx playwright test --shard=$CI_NODE_INDEX/$CI_NODE_TOTAL
  artifacts:
    when: always
    paths: [playwright-report/]
    reports:
      junit: junit.xml      # Automatyczne test results w MR!

pages:
  stage: report
  needs: [test]
  script:
    - npx playwright merge-reports --reporter=html ./blob-reports
    - mv playwright-report public
  artifacts:
    paths: [public]
  only: [main]              # Tylko na main branchu
\`\`\`

## Kluczowe elementy

- **stages**: install → test → report (sekwencyjne etapy)
- **parallel: 4**: 4 równoległe joby, \`$CI_NODE_INDEX/$CI_NODE_TOTAL\` do shardingu
- **needs**: DAG — report nie czeka na wszystkie testy, tylko na ich zakończenie
- **artifacts:reports:junit**: Automatyczne wykrywanie wyników w Merge Request
- **pages**: Raport HTML dostępny pod \`https://<grupa>.gitlab.io/<projekt>/\`

## Merge Request pipelines

\`\`\`yaml
test:
  rules:
    - if: $CI_PIPELINE_SOURCE == 'merge_request_event'  # tylko na MR
    - if: $CI_COMMIT_BRANCH == 'main'                   # lub na main
\`\`\`

## Cache vs Artifacts

- **cache**: dla zależności (node_modules, browsers) — współdzielone między jobami
- **artifacts**: dla wyników (reports, screenshots) — przekazywane między stages

## Rozszerzenie praktyczne

### Jak pracować z tym tematem w prawdziwym projekcie

Ta lekcja nie powinna kończyć się na znajomości składni. W praktyce temat **GitLab CI/CD Integration** warto traktować jako mały proces inżynierski: najpierw określasz ryzyko, potem projektujesz minimalny scenariusz, następnie dodajesz obserwowalność i dopiero na końcu optymalizujesz implementację. Dzięki temu test jest czytelny dla zespołu i łatwy do utrzymania po zmianach w aplikacji.

**Kontekst lekcji:** .gitlab-ci.yml, stages, cache, parallel, artifacts, GitLab Pages, MR pipelines. Przed napisaniem kodu odpowiedz na trzy pytania:

1. Co ma udowodnić ten test lub konfiguracja?
2. Jaki sygnał diagnostyczny otrzymam, gdy coś się zepsuje?
3. Który fragment powinien być współdzielony jako helper, fixture albo konwencja zespołowa?

### Proponowany workflow

1. **Arrange** – przygotuj dane, konfigurację i stan aplikacji. Nie ukrywaj istotnych założeń w losowych helperach.
2. **Act** – wykonaj jedną główną akcję lub jeden spójny przepływ użytkownika/API.
3. **Assert** – sprawdź efekt na poziomie widocznym dla użytkownika albo kontraktu systemu.
4. **Diagnose** – dodaj trace, screenshot, attachment, log lub nazwany \`test.step\`, aby awaria była zrozumiała bez lokalnego odtwarzania.
5. **Refactor** – po drugim podobnym scenariuszu wydziel helper; po trzecim rozważ fixture lub obiekt domenowy.

### Kryteria dobrej implementacji

- test ma nazwę opisującą zachowanie biznesowe, nie tylko kliknięcia,
- selektory są stabilne i preferują role/test id zamiast CSS zależnego od layoutu,
- asercje weryfikują rezultat, a nie szczegóły implementacyjne,
- dane testowe są izolowane i możliwe do posprzątania,
- błąd w CI daje wystarczająco informacji, żeby rozpocząć diagnozę bez zgadywania,
- konfiguracja jest jawna i możliwa do uruchomienia lokalnie oraz w pipeline.

### Checklist przed code review

- [ ] Czy test można uruchomić samodzielnie?
- [ ] Czy awaria wskazuje przyczynę, a nie tylko timeout?
- [ ] Czy usunięto \`test.only\`, sztuczne timeouty i debugowe logi?
- [ ] Czy przykład obejmuje scenariusz pozytywny oraz przynajmniej jeden negatywny?
- [ ] Czy nazwy helperów mówią językiem domeny, a nie językiem implementacji UI?
`,
    codeExamples: [`stages: [install, test, report]
test:
  stage: test
  image: mcr.microsoft.com/playwright:v1.60.0-focal
  parallel: 4
  needs: [install]
  script:
    - npx playwright test --shard=$CI_NODE_INDEX/$CI_NODE_TOTAL
  artifacts:
    when: always
    reports:
      junit: junit.xml`,
      "// Praktyczny szablon: GitLab CI/CD Integration\nimport { test, expect } from '@playwright/test';\n\ntest.describe('GitLab CI/CD Integration', () => {\n  test('realizuje scenariusz z czytelną diagnostyką', async ({ page }, testInfo) => {\n    await test.step('Arrange: przygotuj stan początkowy', async () => {\n      // TODO: utwórz dane testowe przez API albo fixture zamiast polegać na stanie środowiska\n      await page.goto('/');\n    });\n\n    await test.step('Act: wykonaj najważniejszą akcję użytkownika', async () => {\n      // TODO: użyj stabilnych lokatorów: getByRole(), getByTestId(), getByLabel()\n      await page.getByRole('main').waitFor();\n    });\n\n    await test.step('Assert: potwierdź efekt biznesowy', async () => {\n      await expect(page.getByRole('main')).toBeVisible();\n    });\n\n    await testInfo.attach('diagnostic-context', {\n      body: JSON.stringify({ lesson: 'GitLab CI/CD Integration', url: page.url() }, null, 2),\n      contentType: 'application/json',\n    });\n  });\n});",
      "// Helper do utrzymania spójnych testów dla tematu: GitLab CI/CD Integration\ntype CheckResult = { name: string; passed: boolean; details?: string };\n\nexport function summarizeChecks(checks: CheckResult[]) {\n  const failed = checks.filter(check => !check.passed);\n  return {\n    total: checks.length,\n    passed: checks.length - failed.length,\n    failed: failed.length,\n    message: failed.length\n      ? `Niepowodzenia: ${failed.map(f => f.name).join(', ')}`\n      : 'Wszystkie kontrole zakończone sukcesem',\n  };\n}\n\n// Użycie w teście:\n// const summary = summarizeChecks([{ name: 'widoczny nagłówek', passed: true }]);\n// expect(summary.failed).toBe(0);",
    ], exercises: [{ id: "ex-11-2-1", title: "Basic pipeline", description: "Stwórz .gitlab-ci.yml z stages." },{ id: "ex-11-2-2", title: "Parallel execution", description: "Skonfiguruj parallel: 4." },{ id: "ex-11-2-3", title: "JUnit reports", description: "Dodaj artifacts:reports:junit." },{ id: "ex-11-2-4", title: "GitLab Pages", description: "Hostuj raport HTML." },{ id: "ex-11-2-5", title: "MR pipeline", description: "Dodaj rules dla merge_request_event." },{ id: "ex-11-2-6", title: "Cache", description: "Skonfiguruj cache dla node_modules." }], quiz: [{ id: "q11-2-1", question: "GitLab stages?", options: ["Nic", "Sekwencyjne etapy pipeline (install, test, report)", "Nowy", "Plugin"], correctAnswer: 1 },{ id: "q11-2-2", question: "parallel keyword?", options: ["Nic", "Uruchamia N równoległych jobów z $CI_NODE_INDEX", "Nowy", "Plugin"], correctAnswer: 1 },{ id: "q11-2-3", question: "needs?", options: ["Nic", "Job dependency — DAG zamiast sekwencyjnych stages", "Nowy", "Plugin"], correctAnswer: 1 },{ id: "q11-2-4", question: "GitLab Pages?", options: ["Nic", "Darmowy hosting statycznych stron — idealny dla HTML raportów", "Nowy", "Plugin"], correctAnswer: 1 },
      { id: "q11-2-extra-5", question: "Co jest najlepszym pierwszym krokiem przed automatyzacją scenariusza?", options: ["Od razu pisać selektory CSS", "Zdefiniować ryzyko, oczekiwany rezultat i dane wejściowe", "Dodać waitForTimeout", "Uruchomić test tylko lokalnie"], correctAnswer: 1, explanation: "Dobry test zaczyna się od celu i ryzyka, nie od implementacyjnych kliknięć." },
      { id: "q11-2-extra-6", question: "Jaki element najbardziej zwiększa wartość diagnostyczną w temacie: GitLab CI/CD Integration?", options: ["Nazwany test.step i attachment z kontekstem", "Więcej losowych timeoutów", "Ukrycie błędów w catch", "Wyłączenie trace w CI"], correctAnswer: 0, explanation: "Nazwane kroki i załączniki skracają analizę awarii w pipeline." },
    ],
    references: [{ title: "GitLab CI Docs", url: "https://docs.gitlab.com/ee/ci/" },{ title: "Playwright CI Guide", url: "https://playwright.dev/docs/ci" }], tipsAndTricks: ["💡 parallel + $CI_NODE_INDEX to natywny sharding w GitLab.","💡 needs tworzy DAG — szybsze niż sekwencyjne stages.","💡 GitLab Pages za darmo hostuje raporty HTML.","💡 artifacts:reports:junit automatycznie pokazuje wyniki w MR.",
      "Dla tematu 'GitLab CI/CD Integration' zapisuj decyzje projektowe obok testu: co sprawdzamy, czego celowo nie sprawdzamy i dlaczego.",
      "Jeżeli awaria w CI wymaga lokalnego odtwarzania bez trace/logów, dodaj diagnostykę zanim dopiszesz kolejne scenariusze.",
      "Najpierw stabilny, czytelny test; dopiero potem skracanie i uogólnianie kodu.",
    ], commonMistakes: [{ mistake: "Brak cache", solution: "Wolne runy — zawsze cacheuj node_modules." },{ mistake: "Brak artifacts przy fail", solution: "when: always — raport potrzebny nawet gdy testy failną." },
      { mistake: "Test opisuje implementację zamiast zachowania", solution: "Nazwij scenariusz językiem użytkownika lub kontraktu API, a szczegóły UI ukryj w helperach." },
      { mistake: "Brak informacji diagnostycznych przy awarii", solution: "Dodaj test.step, trace, screenshot, attachment albo log z kluczowymi danymi wejściowymi." },
    ],
  },
};
