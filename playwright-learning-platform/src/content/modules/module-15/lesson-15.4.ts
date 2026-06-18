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
- Mentor junior QAs`,
    codeExamples: [`echo "=== Final Checklist ==="
npx playwright test --reporter=json > results.json
TOTAL=$(node -e "const r=require(./results.json);console.log(r.suites.flatMap(s=>s.specs).length)")
echo "Total tests: $TOTAL"
npx eslint . --quiet && echo "Lint: OK"
npm audit --audit-level=high && echo "Audit: OK"`],
    exercises: [{id:"ex-15-4-1",title:"Capstone plan",description:"Stworz."},{id:"ex-15-4-2",title:"Checklist",description:"Verify deliverables."},{id:"ex-15-4-3",title:"Self-assessment",description:"Score yourself."},{id:"ex-15-4-4",title:"Portfolio",description:"GitHub showcase."},{id:"ex-15-4-5",title:"Career plan",description:"Next steps."}],
    quiz: [{id:"q15-4-1",question:"Capstone requirements?",options:["Nic","50+ tests, POM, CI/CD, docs","Nowy","Plugin"],correctAnswer:1},{id:"q15-4-2",question:"Certification levels?",options:["Nic","Foundation/Professional/Expert","Nowy","Plugin"],correctAnswer:1},{id:"q15-4-3",question:"SDET role?",options:["Nic","Software Dev Engineer in Test","Nowy","Plugin"],correctAnswer:1},{id:"q15-4-4",question:"Continuous learning?",options:["Nic","Community, conferences, OSS","Nowy","Plugin"],correctAnswer:1}],
    references: [{title:"Playwright GitHub",url:"https://github.com/microsoft/playwright"},{title:"Playwright Discord",url:"https://discord.gg/playwright"}],
    tipsAndTricks: ["Capstone = portfolio piece.","Clean README + CI badge = credibility.","Follow Playwright releases."],
    commonMistakes: [{mistake:"No documentation",solution:"Best project invisible."},{mistake:"No CI/CD",solution:"Manual testing = outdated."}],
  },
};
