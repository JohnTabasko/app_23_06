import type { Lesson } from "../../../renderer/types";
export const lesson11_1: Lesson = {
  id: "11.1", moduleId: 11, title: "GitHub Actions Integration", duration: "120 min",
  description: "Workflows, matrix strategy, sharding, cache, artifacts, secrets, PR comments, scheduled runs", order: 1, difficulty: "advanced", tags: ["GitHub-Actions","CI/CD","workflow","matrix","sharding","cache","secrets"],
  content: {
    objective: `Po lekcji: tworzysz kompletny workflow z matrix, sharding, cache, artifacts, secrets, PR comments.`,
    theory: `# 11.1: GitHub Actions Integration

## Dlaczego CI/CD?

Ręczne uruchamianie testów nie skaluje się. CI/CD automatyzuje testy przy każdym pushu i PR, dając **natychmiastowy feedback** czy zmiany nie psują aplikacji.

## Workflow structure

\`\`\`yaml
name: Playwright Tests
on:
  push: { branches: [main] }
  pull_request: { branches: [main] }
  schedule: [{ cron: '0 3 * * *' }]  # nightly

jobs:
  test:
    runs-on: ubuntu-latest
    strategy:
      fail-fast: false
      matrix:
        browser: [chromium, firefox, webkit]
        shardIndex: [1, 2, 3, 4]
        shardTotal: [4]
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20, cache: 'npm' }
      - run: npm ci
      - run: npx playwright install --with-deps \${{ matrix.browser }}
      - run: npx playwright test --shard=\${{ matrix.shardIndex }}/\${{ matrix.shardTotal }} --project=\${{ matrix.browser }}
      - uses: actions/upload-artifact@v4
        if: always()
        with: { name: report-\${{ matrix.browser }}-\${{ matrix.shardIndex }}, path: playwright-report/ }
\`\`\`

## Cache strategy — klucz do szybkości

\`cache: 'npm'\` w setup-node automatycznie cacheuje node_modules. Playwright od v1.49+ automatycznie cacheuje przeglądarki.

## Secrets management

\`\`\`yaml
env:
  BASE_URL: \${{ secrets.BASE_URL }}
  API_KEY: \${{ secrets.API_KEY }}
# NIGDY nie hardcoduj sekretów w YAML!
\`\`\`

## PR comments

\`\`\`yaml
- uses: actions/github-script@v7
  if: github.event_name == 'pull_request'
  with:
    script: |
      github.rest.issues.createComment({
        issue_number: context.issue.number,
        body: '✅ Tests passed: [View report](https://...)'
      })
\`\`\`

## Rozszerzenie praktyczne

### Jak pracować z tym tematem w prawdziwym projekcie

Ta lekcja nie powinna kończyć się na znajomości składni. W praktyce temat **GitHub Actions Integration** warto traktować jako mały proces inżynierski: najpierw określasz ryzyko, potem projektujesz minimalny scenariusz, następnie dodajesz obserwowalność i dopiero na końcu optymalizujesz implementację. Dzięki temu test jest czytelny dla zespołu i łatwy do utrzymania po zmianach w aplikacji.

**Kontekst lekcji:** Workflows, matrix strategy, sharding, cache, artifacts, secrets, PR comments, scheduled runs. Przed napisaniem kodu odpowiedz na trzy pytania:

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
    codeExamples: [`name: Playwright Tests
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    strategy:
      matrix:
        browser: [chromium, firefox, webkit]
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20 }
      - run: npm ci
      - run: npx playwright install --with-deps \${{ matrix.browser }}
      - run: npx playwright test --project=\${{ matrix.browser }}
      - uses: actions/upload-artifact@v4
        if: always()
        with: { name: playwright-report, path: playwright-report/ }`,
      "// Praktyczny szablon: GitHub Actions Integration\nimport { test, expect } from '@playwright/test';\n\ntest.describe('GitHub Actions Integration', () => {\n  test('realizuje scenariusz z czytelną diagnostyką', async ({ page }, testInfo) => {\n    await test.step('Arrange: przygotuj stan początkowy', async () => {\n      // TODO: utwórz dane testowe przez API albo fixture zamiast polegać na stanie środowiska\n      await page.goto('/');\n    });\n\n    await test.step('Act: wykonaj najważniejszą akcję użytkownika', async () => {\n      // TODO: użyj stabilnych lokatorów: getByRole(), getByTestId(), getByLabel()\n      await page.getByRole('main').waitFor();\n    });\n\n    await test.step('Assert: potwierdź efekt biznesowy', async () => {\n      await expect(page.getByRole('main')).toBeVisible();\n    });\n\n    await testInfo.attach('diagnostic-context', {\n      body: JSON.stringify({ lesson: 'GitHub Actions Integration', url: page.url() }, null, 2),\n      contentType: 'application/json',\n    });\n  });\n});",
      "// Helper do utrzymania spójnych testów dla tematu: GitHub Actions Integration\ntype CheckResult = { name: string; passed: boolean; details?: string };\n\nexport function summarizeChecks(checks: CheckResult[]) {\n  const failed = checks.filter(check => !check.passed);\n  return {\n    total: checks.length,\n    passed: checks.length - failed.length,\n    failed: failed.length,\n    message: failed.length\n      ? `Niepowodzenia: ${failed.map(f => f.name).join(', ')}`\n      : 'Wszystkie kontrole zakończone sukcesem',\n  };\n}\n\n// Użycie w teście:\n// const summary = summarizeChecks([{ name: 'widoczny nagłówek', passed: true }]);\n// expect(summary.failed).toBe(0);",
    ], exercises: [{ id: "ex-11-1-1", title: "Basic workflow", description: "Stwórz plik .yml." },{ id: "ex-11-1-2", title: "Matrix strategy", description: "3 browsery × 4 shardy." },{ id: "ex-11-1-3", title: "Sharding", description: "12 równoległych jobów." },{ id: "ex-11-1-4", title: "Artifacts", description: "Upload reportu." },{ id: "ex-11-1-5", title: "Cache", description: "npm + browsers cache." },{ id: "ex-11-1-6", title: "Secrets", description: "Skonfiguruj GitHub Secrets." }], quiz: [{ id: "q11-1-1", question: "Workflow?", options: ["Nic", "Plik YAML automatyzujący CI/CD w GitHub", "Nowy", "Plugin"], correctAnswer: 1 },{ id: "q11-1-2", question: "Matrix strategy?", options: ["Nic", "Testy na wielu konfiguracjach równolegle", "Nowy", "Plugin"], correctAnswer: 1 },{ id: "q11-1-3", question: "Sharding?", options: ["Nic", "Dzielenie testów na części dla szybszego wykonania", "Nowy", "Plugin"], correctAnswer: 1 },{ id: "q11-1-4", question: "Artifacts?", options: ["Nic", "Pliki wynikowe uploadowane po testach", "Nowy", "Plugin"], correctAnswer: 1 },
      { id: "q11-1-extra-5", question: "Co jest najlepszym pierwszym krokiem przed automatyzacją scenariusza?", options: ["Od razu pisać selektory CSS", "Zdefiniować ryzyko, oczekiwany rezultat i dane wejściowe", "Dodać waitForTimeout", "Uruchomić test tylko lokalnie"], correctAnswer: 1, explanation: "Dobry test zaczyna się od celu i ryzyka, nie od implementacyjnych kliknięć." },
      { id: "q11-1-extra-6", question: "Jaki element najbardziej zwiększa wartość diagnostyczną w temacie: GitHub Actions Integration?", options: ["Nazwany test.step i attachment z kontekstem", "Więcej losowych timeoutów", "Ukrycie błędów w catch", "Wyłączenie trace w CI"], correctAnswer: 0, explanation: "Nazwane kroki i załączniki skracają analizę awarii w pipeline." },
    ],
    references: [{ title: "GitHub Actions Docs", url: "https://docs.github.com/en/actions" },{ title: "Playwright CI Guide", url: "https://playwright.dev/docs/ci" }], tipsAndTricks: ["💡 Cache npm + browsers — 10x szybsze runy.","💡 fail-fast: false — zobacz wszystkie błędy od razu.","💡 workflow_dispatch do ręcznego uruchamiania.",
      "Dla tematu 'GitHub Actions Integration' zapisuj decyzje projektowe obok testu: co sprawdzamy, czego celowo nie sprawdzamy i dlaczego.",
      "Jeżeli awaria w CI wymaga lokalnego odtwarzania bez trace/logów, dodaj diagnostykę zanim dopiszesz kolejne scenariusze.",
      "Najpierw stabilny, czytelny test; dopiero potem skracanie i uogólnianie kodu.",
    ], commonMistakes: [{ mistake: "Brak retry w CI", solution: "Dodaj retries: 2 w playwright.config.ts." },{ mistake: "Brak artifactów przy fail", solution: "if: always() — uploaduj nawet gdy testy failną." },
      { mistake: "Test opisuje implementację zamiast zachowania", solution: "Nazwij scenariusz językiem użytkownika lub kontraktu API, a szczegóły UI ukryj w helperach." },
      { mistake: "Brak informacji diagnostycznych przy awarii", solution: "Dodaj test.step, trace, screenshot, attachment albo log z kluczowymi danymi wejściowymi." },
    ],
  },
};
