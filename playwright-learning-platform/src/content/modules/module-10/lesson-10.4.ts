import type { Lesson } from "../../../renderer/types";
export const lesson10_4: Lesson = {
  id: "10.4", moduleId: 10, title: "Integracja z Allure", duration: "75 min",
  description: "Allure setup, annotations (severity, epic, feature), steps, categories, CI/CD hosting", order: 4, difficulty: "intermediate", tags: ["Allure","annotations","severity","epic","steps","categories","CI"],
  content: {
    objective: `Po lekcji: instalujesz Allure, dodajesz severity/epic/feature/owner annotations, używasz steps i categories, hostujesz raport na GitHub Pages.`,
    theory: `# 10.4: Integracja z Allure

## Dlaczego Allure?

Allure to **najbogatszy framework raportowania** dostępny dla Playwright. Oferuje: hierarchiczną organizację testów (Epic → Feature → Story), severity levels, timeline view, historię trendów, kategorie błędów. Idealny dla menedżerów i stakeholderów którzy potrzebują wizualnych, zrozumiałych raportów.

## Installation

\`\`\`bash
npm install -D allure-playwright
npx playwright test --reporter=allure-playwright
allure generate ./allure-results -o ./allure-report --clean
allure open ./allure-report
\`\`\`

## Test annotations

\`\`\`typescript
import { allure } from 'allure-playwright';

test('critical login test', async ({ page }) => {
  await allure.description('Test sprawdza logowanie z poprawnymi danymi');
  await allure.severity('critical');  // blocker, critical, normal, minor, trivial
  await allure.tag('auth', 'smoke');
  await allure.epic('Authentication');
  await allure.feature('Login');
  await allure.story('Valid credentials');
  await allure.owner('team-frontend');
  await allure.issue('PROJ-1234', 'https://jira.example.com/PROJ-1234');
  await allure.tms('TC-5678', 'https://testrail.example.com/TC-5678');
});
\`\`\`

## Steps — automatycznie z test.step()

\`\`\`typescript
await test.step('Open login page', async () => { await page.goto('/login'); });
await test.step('Fill credentials', async () => { await page.fill('#email', 'admin@test.pl'); });
await test.step('Submit and verify', async () => {
  await page.click('button[type=submit]');
  await expect(page).toHaveURL('/dashboard');
});
\`\`\`

## Categories — klasyfikacja błędów

\`\`\`json
[
  { "name": "Product defects", "matchedStatuses": ["failed"], "messageRegex": ".*AssertionError.*" },
  { "name": "Test defects", "matchedStatuses": ["broken"] },
  { "name": "Infrastructure", "matchedStatuses": ["failed"], "traceRegex": ".*ECONNREFUSED.*" }
]
\`\`\`

## CI/CD — GitHub Pages hosting

\`\`\`yaml
- run: npx playwright test --reporter=allure-playwright
- uses: simple-elf/allure-report-action@v1
  if: always()
  with: { allure_results: allure-results }
- uses: peaceiris/actions-gh-pages@v3
  with: { publish_dir: allure-report }
\`\`\``,
    codeExamples: [`import { allure } from "allure-playwright";
test("critical", async ({ page }) => {
  await allure.severity("critical");
  await allure.epic("Auth");
  await allure.feature("Login");
  await allure.owner("team-frontend");
  await allure.issue("PROJ-1234", "https://jira.example.com/PROJ-1234");
});`,`await test.step("Login", async () => {
  await page.goto("/login");
  await page.fill("#email","admin@test.pl");
  await page.click("button");
});`], exercises: [{ id: "ex-10-4-1", title: "Install Allure", description: "Skonfiguruj allure-playwright." },{ id: "ex-10-4-2", title: "Annotations", description: "Dodaj severity, epic, feature, owner." },{ id: "ex-10-4-3", title: "Steps", description: "Użyj test.step() — automatycznie w Allure." },{ id: "ex-10-4-4", title: "Categories", description: "Stwórz categories.json." },{ id: "ex-10-4-5", title: "CI/CD", description: "Hostuj raport na GitHub Pages." },{ id: "ex-10-4-6", title: "History", description: "Skonfiguruj przechowywanie historii." }], quiz: [{ id: "q10-4-1", question: "Allure?", options: ["Nic", "Najbogatszy framework raportowania — severity, epic, timeline, trendy", "Nowy", "Plugin"], correctAnswer: 1 },{ id: "q10-4-2", question: "Severity levels?", options: ["Nic", "blocker/critical/normal/minor/trivial — priorytetyzacja błędów", "Nowy", "Plugin"], correctAnswer: 1 },{ id: "q10-4-3", question: "Epic/Feature/Story?", options: ["Nic", "Hierarchiczna organizacja testów w Allure", "Nowy", "Plugin"], correctAnswer: 1 },{ id: "q10-4-4", question: "Categories?", options: ["Nic", "Automatyczna klasyfikacja błędów według wzorców", "Nowy", "Plugin"], correctAnswer: 1 }],
    references: [{ title: "Allure Docs", url: "https://allurereport.org/" },{ title: "allure-playwright", url: "https://www.npmjs.com/package/allure-playwright" }], tipsAndTricks: ["💡 Allure daje najbogatsze raporty — idealne dla stakeholderów.","💡 Severity pozwala priorytetyzować błędy: critical first.","💡 Categories automatycznie klasyfikują błędy — product vs test vs infrastructure.","💡 test.step() automatycznie tworzy steps w Allure — zero dodatkowego kodu."], commonMistakes: [{ mistake: "Brak annotations", solution: "Allure bez nich to zwykły raport — traci 80% wartości." },{ mistake: "Brak CI integration", solution: "Hostuj raport na GitHub Pages — dostępny dla całego zespołu." }],
  },
};
