import type { Lesson } from "../../../renderer/types";
export const lesson15_4: Lesson = {
  id: "15.4", moduleId: 15, title: "Capstone Project i Final Assessment", duration: "240 min",
  description: "Capstone project, certification criteria, career paths, continuous learning", order: 4, difficulty: "expert",
  tags: ["capstone","certification","career","assessment"],
  content: {
    objective: `Po lekcji: planujesz capstone project, znasz wymagania certyfikacji, rozumiesz sciezki kariery.`,
    theory: `# 15.4: Capstone Project i Final Assessment

## Capstone Project Requirements

### Minimum (Pass)
- [ ] Working Playwright project from scratch
- [ ] Page Object Model architecture
- [ ] 50+ meaningful tests
- [ ] Coverage: UI, API, visual, accessibility
- [ ] CI/CD pipeline
- [ ] Comprehensive documentation

### Excellence (Distinction)
- [ ] Multi-browser testing (3 engines)
- [ ] Mobile testing
- [ ] 100+ tests with 90%+ critical path coverage
- [ ] Custom reporters
- [ ] Performance budgets + monitoring
- [ ] Security scanning integrated
- [ ] Allure/Percy integration
- [ ] Slack/Teams notifications

### Deliverables Checklist
1. GitHub repository with clean history
2. README.md with setup, run, architecture
3. Complete Page Object Model hierarchy
4. Fixtures for auth, pages, test data
5. Test suites: smoke, regression, API, visual, a11y
6. CI/CD pipeline (GitHub Actions)
7. Quality gates (lint, test, coverage thresholds)
8. HTML + Allure reports
9. CONTRIBUTING.md + CHANGELOG.md
10. Presentation (10-15 slides)

## Final Assessment Areas

| Area | Topics | Weight |
|------|--------|--------|
| Fundamentals | Browser/Context/Page | 15% |
| Assertions | Web-first, generic, API | 10% |
| Test Runner | describe, hooks, steps | 10% |
| Fixtures | Custom, worker-scoped, auto | 10% |
| POM | BasePage, components, advanced | 15% |
| API Testing | REST, GraphQL, schema | 10% |
| CI/CD | GitHub Actions, GitLab, Jenkins | 10% |
| Security/A11y | OWASP, WCAG, visual | 10% |
| Best Practices | Architecture, patterns | 10% |

## Certification Criteria

### Playwright Foundation Certified
- Complete Modules 1-5, Score 80%+, Submit 1 mini-project

### Playwright Professional Certified
- Complete Modules 1-10, Score 85%+, Submit 2 mini-projects

### Playwright Expert Certified
- Complete ALL 15 Modules, Score 90%+, Capstone Project, Pass practical exam

## Career Paths

| Role | Key Skills |
|------|-----------|
| QA Automation Engineer | Playwright + CI/CD + POM |
| SDET | Playwright + API + Performance + Security |
| Test Architect | All modules + Team practices + Strategy |

## Continuous Learning
- Follow Playwright GitHub releases
- Join Playwright Discord community
- Attend Test Automation conferences
- Contribute to open source testing tools
- Mentor junior QAs

## Rozszerzenie praktyczne

### Jak pracować z tym tematem w prawdziwym projekcie

Ta lekcja nie powinna kończyć się na znajomości składni. W praktyce temat **Capstone Project i Final Assessment** warto traktować jako mały proces inżynierski: najpierw określasz ryzyko, potem projektujesz minimalny scenariusz, następnie dodajesz obserwowalność i dopiero na końcu optymalizujesz implementację. Dzięki temu test jest czytelny dla zespołu i łatwy do utrzymania po zmianach w aplikacji.

**Kontekst lekcji:** Capstone project, certification criteria, career paths, continuous learning. Przed napisaniem kodu odpowiedz na trzy pytania:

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
    codeExamples: [`echo "=== Final Checklist ==="
npx playwright test --reporter=json > results.json
TOTAL=$(node -e "const r=require(./results.json);console.log(r.suites.flatMap(s=>s.specs).length)")
echo "Total tests: $TOTAL"
npx eslint . --quiet && echo "Lint: OK"
npm audit --audit-level=high && echo "Audit: OK"`,
      "// Praktyczny szablon: Capstone Project i Final Assessment\nimport { test, expect } from '@playwright/test';\n\ntest.describe('Capstone Project i Final Assessment', () => {\n  test('realizuje scenariusz z czytelną diagnostyką', async ({ page }, testInfo) => {\n    await test.step('Arrange: przygotuj stan początkowy', async () => {\n      // TODO: utwórz dane testowe przez API albo fixture zamiast polegać na stanie środowiska\n      await page.goto('/');\n    });\n\n    await test.step('Act: wykonaj najważniejszą akcję użytkownika', async () => {\n      // TODO: użyj stabilnych lokatorów: getByRole(), getByTestId(), getByLabel()\n      await page.getByRole('main').waitFor();\n    });\n\n    await test.step('Assert: potwierdź efekt biznesowy', async () => {\n      await expect(page.getByRole('main')).toBeVisible();\n    });\n\n    await testInfo.attach('diagnostic-context', {\n      body: JSON.stringify({ lesson: 'Capstone Project i Final Assessment', url: page.url() }, null, 2),\n      contentType: 'application/json',\n    });\n  });\n});",
      "// Helper do utrzymania spójnych testów dla tematu: Capstone Project i Final Assessment\ntype CheckResult = { name: string; passed: boolean; details?: string };\n\nexport function summarizeChecks(checks: CheckResult[]) {\n  const failed = checks.filter(check => !check.passed);\n  return {\n    total: checks.length,\n    passed: checks.length - failed.length,\n    failed: failed.length,\n    message: failed.length\n      ? `Niepowodzenia: ${failed.map(f => f.name).join(', ')}`\n      : 'Wszystkie kontrole zakończone sukcesem',\n  };\n}\n\n// Użycie w teście:\n// const summary = summarizeChecks([{ name: 'widoczny nagłówek', passed: true }]);\n// expect(summary.failed).toBe(0);",
    ],
    exercises: [{id:"ex-15-4-1",title:"Capstone plan",description:"Stworz."},{id:"ex-15-4-2",title:"Checklist",description:"Verify deliverables."},{id:"ex-15-4-3",title:"Self-assessment",description:"Score yourself."},{id:"ex-15-4-4",title:"Portfolio",description:"GitHub showcase."},{id:"ex-15-4-5",title:"Career plan",description:"Next steps."},
      { id: "ex-15-4-extra-6", title: "Mapa ryzyk", description: "Wypisz 5 ryzyk dla tej lekcji i przypisz do każdego konkretną asercję lub metrykę diagnostyczną." },
    ],
    quiz: [{id:"q15-4-1",question:"Capstone requirements?",options:["Nic","50+ tests, POM, CI/CD, docs","Nowy","Plugin"],correctAnswer:1},{id:"q15-4-2",question:"Certification levels?",options:["Nic","Foundation/Professional/Expert","Nowy","Plugin"],correctAnswer:1},{id:"q15-4-3",question:"SDET role?",options:["Nic","Software Dev Engineer in Test","Nowy","Plugin"],correctAnswer:1},{id:"q15-4-4",question:"Continuous learning?",options:["Nic","Community, conferences, OSS","Nowy","Plugin"],correctAnswer:1},
      { id: "q15-4-extra-5", question: "Co jest najlepszym pierwszym krokiem przed automatyzacją scenariusza?", options: ["Od razu pisać selektory CSS", "Zdefiniować ryzyko, oczekiwany rezultat i dane wejściowe", "Dodać waitForTimeout", "Uruchomić test tylko lokalnie"], correctAnswer: 1, explanation: "Dobry test zaczyna się od celu i ryzyka, nie od implementacyjnych kliknięć." },
      { id: "q15-4-extra-6", question: "Jaki element najbardziej zwiększa wartość diagnostyczną w temacie: Capstone Project i Final Assessment?", options: ["Nazwany test.step i attachment z kontekstem", "Więcej losowych timeoutów", "Ukrycie błędów w catch", "Wyłączenie trace w CI"], correctAnswer: 0, explanation: "Nazwane kroki i załączniki skracają analizę awarii w pipeline." },
    ],
    references: [{title:"Playwright GitHub",url:"https://github.com/microsoft/playwright"},{title:"Playwright Discord",url:"https://discord.gg/playwright"}],
    tipsAndTricks: ["Capstone = portfolio piece.","Clean README + CI badge = credibility.","Follow Playwright releases.",
      "Dla tematu 'Capstone Project i Final Assessment' zapisuj decyzje projektowe obok testu: co sprawdzamy, czego celowo nie sprawdzamy i dlaczego.",
      "Jeżeli awaria w CI wymaga lokalnego odtwarzania bez trace/logów, dodaj diagnostykę zanim dopiszesz kolejne scenariusze.",
      "Najpierw stabilny, czytelny test; dopiero potem skracanie i uogólnianie kodu.",
    ],
    commonMistakes: [{mistake:"No documentation",solution:"Best project invisible."},{mistake:"No CI/CD",solution:"Manual testing = outdated."},
      { mistake: "Test opisuje implementację zamiast zachowania", solution: "Nazwij scenariusz językiem użytkownika lub kontraktu API, a szczegóły UI ukryj w helperach." },
      { mistake: "Brak informacji diagnostycznych przy awarii", solution: "Dodaj test.step, trace, screenshot, attachment albo log z kluczowymi danymi wejściowymi." },
    ],
  },
};
