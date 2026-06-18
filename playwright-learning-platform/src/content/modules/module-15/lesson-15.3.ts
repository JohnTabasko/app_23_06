import type { Lesson } from "../../../renderer/types";
export const lesson15_3: Lesson = {
  id: "15.3", moduleId: 15, title: "Complete Project Setup z CI/CD", duration: "180 min",
  description: "Repo setup, CI/CD, quality gates, conventional commits, conventions, documentation", order: 3, difficulty: "expert",
  tags: ["project-setup","CI/CD","quality-gates","conventional-commits","documentation"],
  content: {
    objective: `Po lekcji: zakladasz repo, konfigurujesz CI/CD, quality gates, conventional commits, dokumentacje, monitoring.`,
    theory: `# 15.3: Complete Project Setup z CI/CD i Best Practices

## Git repository setup

\`\`\`bash
git init
echo "node_modules/\ndist/\n.env\n.DS_Store" > .gitignore
echo "* text=auto" > .gitattributes
npm init -y
npm install -D @playwright/test typescript eslint prettier husky lint-staged
\`\`\`

## Conventional commits

\`\`\`bash
npm install -D @commitlint/cli @commitlint/config-conventional
echo "module.exports = { extends: ['@commitlint/config-conventional'] };" > commitlint.config.js
npx husky add .husky/commit-msg 'npx --no -- commitlint --edit $1'
\`\`\`

## Complete CI/CD (GitHub Actions)

\`\`\`yaml
name: Playwright Tests
on:
  push: { branches: [main] }
  pull_request: { branches: [main] }
  schedule: [{ cron: '0 3 * * *' }]

jobs:
  lint:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20, cache: 'npm' }
      - run: npm ci
      - run: npx eslint . && npx prettier --check .

  test:
    needs: [lint]
    runs-on: ubuntu-latest
    strategy:
      fail-fast: false
      matrix:
        shardIndex: [1, 2, 3, 4]
        shardTotal: [4]
        browser: [chromium, firefox]
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20, cache: 'npm' }
      - run: npm ci
      - run: npx playwright install --with-deps \${{ matrix.browser }}
      - run: npx playwright test --shard=\${{ matrix.shardIndex }}/\${{ matrix.shardTotal }} --project=\${{ matrix.browser }}
      - uses: actions/upload-artifact@v4
        if: always()
        with:
          name: blob-\${{ matrix.browser }}-\${{ matrix.shardIndex }}
          path: blob-report/

  merge-reports:
    if: always()
    needs: [test]
    runs-on: ubuntu-latest
    steps:
      - uses: actions/download-artifact@v4
        with: { path: all-blobs, pattern: 'blob-*', merge-multiple: true }
      - run: npx playwright merge-reports --reporter=html ./all-blobs
      - uses: actions/upload-artifact@v4
        with: { name: html-report, path: playwright-report }

  notify:
    if: failure()
    needs: [merge-reports]
    runs-on: ubuntu-latest
    steps:
      - uses: slackapi/slack-github-action@v1
        with: { payload: '{"text":"Tests FAILED"}' }
        env: { SLACK_WEBHOOK_URL: '\${{ secrets.SLACK_WEBHOOK }}' }
\`\`\`

## Quality gates

\`\`\`bash
# Gate: success rate > 95%
PASSED=$(grep -c 'passed' results.json)
TOTAL=$(grep -c '"status"' results.json)
SUCCESS_RATE=$((PASSED * 100 / TOTAL))
if [ $SUCCESS_RATE -lt 95 ]; then
  echo "Quality gate FAILED: $SUCCESS_RATE% < 95%"
  exit 1
fi
echo "Quality gate PASSED: $SUCCESS_RATE%"
\`\`\`

## Project structure checklist

- [ ] playwright.config.ts (base + env variants)
- [ ] tsconfig.json (strict mode)
- [ ] .eslintrc.json (plugin-playwright)
- [ ] .prettierrc
- [ ] .husky/pre-commit (lint-staged)
- [ ] commitlint.config.js
- [ ] .github/workflows/ci.yml
- [ ] .github/CODEOWNERS
- [ ] .github/PULL_REQUEST_TEMPLATE.md
- [ ] README.md (setup, running, architecture)
- [ ] CONTRIBUTING.md
- [ ] CHANGELOG.md
- [ ] SECURITY.md
- [ ] .env.example
- [ ] .gitignore

## Rozszerzenie praktyczne

### Jak pracować z tym tematem w prawdziwym projekcie

Ta lekcja nie powinna kończyć się na znajomości składni. W praktyce temat **Complete Project Setup z CI/CD** warto traktować jako mały proces inżynierski: najpierw określasz ryzyko, potem projektujesz minimalny scenariusz, następnie dodajesz obserwowalność i dopiero na końcu optymalizujesz implementację. Dzięki temu test jest czytelny dla zespołu i łatwy do utrzymania po zmianach w aplikacji.

**Kontekst lekcji:** Repo setup, CI/CD, quality gates, conventional commits, conventions, documentation. Przed napisaniem kodu odpowiedz na trzy pytania:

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
    codeExamples: [`// Quality gate check
const results = JSON.parse(fs.readFileSync("results.json","utf8"));
const passed = results.suites.flatMap(s=>s.specs).filter(t=>t.ok).length;
const total = results.suites.flatMap(s=>s.specs).length;
const rate = (passed/total*100).toFixed(1);
if (rate < 95) { console.error("Gate FAILED: "+rate+"%"); process.exit(1); }
console.log("Gate PASSED: "+rate+"%");`,
      "// Praktyczny szablon: Complete Project Setup z CI/CD\nimport { test, expect } from '@playwright/test';\n\ntest.describe('Complete Project Setup z CI/CD', () => {\n  test('realizuje scenariusz z czytelną diagnostyką', async ({ page }, testInfo) => {\n    await test.step('Arrange: przygotuj stan początkowy', async () => {\n      // TODO: utwórz dane testowe przez API albo fixture zamiast polegać na stanie środowiska\n      await page.goto('/');\n    });\n\n    await test.step('Act: wykonaj najważniejszą akcję użytkownika', async () => {\n      // TODO: użyj stabilnych lokatorów: getByRole(), getByTestId(), getByLabel()\n      await page.getByRole('main').waitFor();\n    });\n\n    await test.step('Assert: potwierdź efekt biznesowy', async () => {\n      await expect(page.getByRole('main')).toBeVisible();\n    });\n\n    await testInfo.attach('diagnostic-context', {\n      body: JSON.stringify({ lesson: 'Complete Project Setup z CI/CD', url: page.url() }, null, 2),\n      contentType: 'application/json',\n    });\n  });\n});",
      "// Helper do utrzymania spójnych testów dla tematu: Complete Project Setup z CI/CD\ntype CheckResult = { name: string; passed: boolean; details?: string };\n\nexport function summarizeChecks(checks: CheckResult[]) {\n  const failed = checks.filter(check => !check.passed);\n  return {\n    total: checks.length,\n    passed: checks.length - failed.length,\n    failed: failed.length,\n    message: failed.length\n      ? `Niepowodzenia: ${failed.map(f => f.name).join(', ')}`\n      : 'Wszystkie kontrole zakończone sukcesem',\n  };\n}\n\n// Użycie w teście:\n// const summary = summarizeChecks([{ name: 'widoczny nagłówek', passed: true }]);\n// expect(summary.failed).toBe(0);",
    ],
    exercises: [{id:"ex-15-3-1",title:"Repo setup",description:"git init + config."},{id:"ex-15-3-2",title:"CI/CD",description:"GitHub Actions."},{id:"ex-15-3-3",title:"Quality gates",description:"Success>95%."},{id:"ex-15-3-4",title:"Conventions",description:"Commits+PRs."},{id:"ex-15-3-5",title:"Documentation",description:"Full set."},{id:"ex-15-3-6",title:"Secrets",description:"GitHub Secrets."}],
    quiz: [{id:"q15-3-1",question:"Conventional commits?",options:["Nic","feat/fix/docs standard","Nowy","Plugin"],correctAnswer:1},{id:"q15-3-2",question:"Quality gates?",options:["Nic","Kryteria przejscia","Nowy","Plugin"],correctAnswer:1},{id:"q15-3-3",question:"Dependabot?",options:["Nic","Auto-update zaleznosci","Nowy","Plugin"],correctAnswer:1},{id:"q15-3-4",question:"Semantic versioning?",options:["Nic","MAJOR.MINOR.PATCH","Nowy","Plugin"],correctAnswer:1},
      { id: "q15-3-extra-5", question: "Co jest najlepszym pierwszym krokiem przed automatyzacją scenariusza?", options: ["Od razu pisać selektory CSS", "Zdefiniować ryzyko, oczekiwany rezultat i dane wejściowe", "Dodać waitForTimeout", "Uruchomić test tylko lokalnie"], correctAnswer: 1, explanation: "Dobry test zaczyna się od celu i ryzyka, nie od implementacyjnych kliknięć." },
      { id: "q15-3-extra-6", question: "Jaki element najbardziej zwiększa wartość diagnostyczną w temacie: Complete Project Setup z CI/CD?", options: ["Nazwany test.step i attachment z kontekstem", "Więcej losowych timeoutów", "Ukrycie błędów w catch", "Wyłączenie trace w CI"], correctAnswer: 0, explanation: "Nazwane kroki i załączniki skracają analizę awarii w pipeline." },
    ],
    references: [{title:"Conventional Commits",url:"https://www.conventionalcommits.org/"},{title:"GitHub Actions",url:"https://docs.github.com/en/actions"}],
    tipsAndTricks: ["Quality gates = confidence.","Conventional commits = auto changelog.","Dependabot/Renovate for security updates.","Comprehensive README = faster onboarding.",
      "Dla tematu 'Complete Project Setup z CI/CD' zapisuj decyzje projektowe obok testu: co sprawdzamy, czego celowo nie sprawdzamy i dlaczego.",
      "Jeżeli awaria w CI wymaga lokalnego odtwarzania bez trace/logów, dodaj diagnostykę zanim dopiszesz kolejne scenariusze.",
      "Najpierw stabilny, czytelny test; dopiero potem skracanie i uogólnianie kodu.",
    ],
    commonMistakes: [{mistake:"No quality gates",solution:"Broken code slips through."},{mistake:"Missing .gitignore",solution:"node_modules in repo."},
      { mistake: "Test opisuje implementację zamiast zachowania", solution: "Nazwij scenariusz językiem użytkownika lub kontraktu API, a szczegóły UI ukryj w helperach." },
      { mistake: "Brak informacji diagnostycznych przy awarii", solution: "Dodaj test.step, trace, screenshot, attachment albo log z kluczowymi danymi wejściowymi." },
    ],
  },
};
