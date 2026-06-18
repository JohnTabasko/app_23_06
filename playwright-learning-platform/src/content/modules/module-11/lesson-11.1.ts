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
\`\`\``,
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
        with: { name: playwright-report, path: playwright-report/ }`], exercises: [{ id: "ex-11-1-1", title: "Basic workflow", description: "Stwórz plik .yml." },{ id: "ex-11-1-2", title: "Matrix strategy", description: "3 browsery × 4 shardy." },{ id: "ex-11-1-3", title: "Sharding", description: "12 równoległych jobów." },{ id: "ex-11-1-4", title: "Artifacts", description: "Upload reportu." },{ id: "ex-11-1-5", title: "Cache", description: "npm + browsers cache." },{ id: "ex-11-1-6", title: "Secrets", description: "Skonfiguruj GitHub Secrets." }], quiz: [{ id: "q11-1-1", question: "Workflow?", options: ["Nic", "Plik YAML automatyzujący CI/CD w GitHub", "Nowy", "Plugin"], correctAnswer: 1 },{ id: "q11-1-2", question: "Matrix strategy?", options: ["Nic", "Testy na wielu konfiguracjach równolegle", "Nowy", "Plugin"], correctAnswer: 1 },{ id: "q11-1-3", question: "Sharding?", options: ["Nic", "Dzielenie testów na części dla szybszego wykonania", "Nowy", "Plugin"], correctAnswer: 1 },{ id: "q11-1-4", question: "Artifacts?", options: ["Nic", "Pliki wynikowe uploadowane po testach", "Nowy", "Plugin"], correctAnswer: 1 }],
    references: [{ title: "GitHub Actions Docs", url: "https://docs.github.com/en/actions" },{ title: "Playwright CI Guide", url: "https://playwright.dev/docs/ci" }], tipsAndTricks: ["💡 Cache npm + browsers — 10x szybsze runy.","💡 fail-fast: false — zobacz wszystkie błędy od razu.","💡 workflow_dispatch do ręcznego uruchamiania."], commonMistakes: [{ mistake: "Brak retry w CI", solution: "Dodaj retries: 2 w playwright.config.ts." },{ mistake: "Brak artifactów przy fail", solution: "if: always() — uploaduj nawet gdy testy failną." }],
  },
};
