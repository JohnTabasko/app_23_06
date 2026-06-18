import type { Lesson } from "../../../renderer/types";
export const lesson15_2: Lesson = {
  id: "15.2", moduleId: 15, title: "SaaS Dashboard Application Testing", duration: "150 min",
  description: "Multi-tenant, subscriptions, RBAC, dashboards, real-time, feature flags, integrations", order: 2, difficulty: "expert",
  tags: ["SaaS","multi-tenant","subscription","RBAC","dashboard","feature-flags","real-time"],
  content: {
    objective: `Po lekcji: testujesz SaaS: multi-tenancy, subscriptions, RBAC, dashboards, real-time, feature flags, integrations.`,
    theory: `# 15.2: SaaS Dashboard Application Testing

## Multi-tenant architecture

\`\`\`
Organization A (tenant)           Organization B (tenant)
├── Admin users                    ├── Admin users
├── Regular users                  ├── Regular users
├── Custom dashboards              ├── Custom dashboards
└── Isolated data                  └── Isolated data
\`\`\`

## Tenant isolation test

\`\`\`typescript
test("tenant A cannot access tenant B data", async ({ request }) => {
  const respA = await request.post("/api/login", { data: { email: "admin@org-a.com", password: "pass" } });
  const tokenA = (await respA.json()).token;
  const usersA = await request.get("/api/users", { headers: { Authorization: "Bearer " + tokenA } });
  const userIdsA = (await usersA.json()).users.map(u => u.id);
  const resp = await request.get("/api/users/" + userIdsA[0], { headers: { Authorization: "Bearer " + tokenA } });
  expect(resp.status()).toBe(200); // own data works
  const crossResp = await request.get("/api/admin/org-b", { headers: { Authorization: "Bearer " + tokenA } });
  expect(crossResp.status()).toBe(403); // cross-tenant blocked!
});
\`\`\`

## Subscription testing

\`\`\`typescript
test("subscription upgrade flow", async ({ page }) => {
  await page.goto("/billing");
  await expect(page.locator(".current-plan")).toContainText("Starter");
  await page.getByRole("button", { name: "Upgrade to Pro" }).click();
  await page.getByTestId("confirm-upgrade").click();
  await expect(page.locator(".current-plan")).toContainText("Pro");
});
\`\`\`

## Role-based access control

\`\`\`typescript
test.describe("Role permissions", () => {
  test("admin manages users @admin", async ({ adminPage }) => {
    await adminPage.goto("/users");
    await expect(adminPage.addUserButton).toBeVisible();
  });
  test("regular user blocked @user", async ({ userPage }) => {
    const resp = await userPage.goto("/admin/users");
    await expect(userPage.locator(".access-denied")).toBeVisible();
  });
  test("manager views reports not billing @manager", async ({ managerPage }) => {
    await managerPage.goto("/reports");
    await expect(managerPage.reportGrid).toBeVisible();
    await managerPage.goto("/billing");
    await expect(managerPage.locator(".access-denied")).toBeVisible();
  });
});
\`\`\`

## Dashboard + feature flags

\`\`\`typescript
test("dashboard widgets load", async ({ dashboardPage }) => {
  await dashboardPage.goto();
  for (const w of ["revenue", "users", "activity"]) {
    await expect(dashboardPage.getWidget(w)).toBeVisible();
  }
});

test("new dashboard only for beta users", async ({ page }) => {
  await loginAsRole(page, "regular");
  await page.goto("/dashboard");
  await expect(page.locator(".new-dashboard-beta")).toBeHidden();
  await loginAsRole(page, "beta-user");
  await page.goto("/dashboard");
  await expect(page.locator(".new-dashboard-beta")).toBeVisible();
});
\`\`\`

## Rozszerzenie praktyczne

### Jak pracować z tym tematem w prawdziwym projekcie

Ta lekcja nie powinna kończyć się na znajomości składni. W praktyce temat **SaaS Dashboard Application Testing** warto traktować jako mały proces inżynierski: najpierw określasz ryzyko, potem projektujesz minimalny scenariusz, następnie dodajesz obserwowalność i dopiero na końcu optymalizujesz implementację. Dzięki temu test jest czytelny dla zespołu i łatwy do utrzymania po zmianach w aplikacji.

**Kontekst lekcji:** Multi-tenant, subscriptions, RBAC, dashboards, real-time, feature flags, integrations. Przed napisaniem kodu odpowiedz na trzy pytania:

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
    codeExamples: [`const respA = await request.post("/api/login", { data: { email: "admin@org-a.com", password: "pass" } });
const tokenA = (await respA.json()).token;
const crossResp = await request.get("/api/admin/org-b", { headers: { Authorization: "Bearer " + tokenA } });
expect(crossResp.status()).toBe(403); // cross-tenant blocked`,
      "// Praktyczny szablon: SaaS Dashboard Application Testing\nimport { test, expect } from '@playwright/test';\n\ntest.describe('SaaS Dashboard Application Testing', () => {\n  test('realizuje scenariusz z czytelną diagnostyką', async ({ page }, testInfo) => {\n    await test.step('Arrange: przygotuj stan początkowy', async () => {\n      // TODO: utwórz dane testowe przez API albo fixture zamiast polegać na stanie środowiska\n      await page.goto('/');\n    });\n\n    await test.step('Act: wykonaj najważniejszą akcję użytkownika', async () => {\n      // TODO: użyj stabilnych lokatorów: getByRole(), getByTestId(), getByLabel()\n      await page.getByRole('main').waitFor();\n    });\n\n    await test.step('Assert: potwierdź efekt biznesowy', async () => {\n      await expect(page.getByRole('main')).toBeVisible();\n    });\n\n    await testInfo.attach('diagnostic-context', {\n      body: JSON.stringify({ lesson: 'SaaS Dashboard Application Testing', url: page.url() }, null, 2),\n      contentType: 'application/json',\n    });\n  });\n});",
      "// Helper do utrzymania spójnych testów dla tematu: SaaS Dashboard Application Testing\ntype CheckResult = { name: string; passed: boolean; details?: string };\n\nexport function summarizeChecks(checks: CheckResult[]) {\n  const failed = checks.filter(check => !check.passed);\n  return {\n    total: checks.length,\n    passed: checks.length - failed.length,\n    failed: failed.length,\n    message: failed.length\n      ? `Niepowodzenia: ${failed.map(f => f.name).join(', ')}`\n      : 'Wszystkie kontrole zakończone sukcesem',\n  };\n}\n\n// Użycie w teście:\n// const summary = summarizeChecks([{ name: 'widoczny nagłówek', passed: true }]);\n// expect(summary.failed).toBe(0);",
    ],
    exercises: [{id:"ex-15-2-1",title:"Tenant isolation",description:"Test."},{id:"ex-15-2-2",title:"Subscriptions",description:"Upgrade/cancel."},{id:"ex-15-2-3",title:"RBAC",description:"Admin/user/manager."},{id:"ex-15-2-4",title:"Dashboard",description:"Widgets + tables."},{id:"ex-15-2-5",title:"Feature flags",description:"Beta features."},{id:"ex-15-2-6",title:"Real-time",description:"WebSocket."}],
    quiz: [{id:"q15-2-1",question:"Multi-tenancy?",options:["Nic","Jeden system, wielu klientow","Nowy","Plugin"],correctAnswer:1},{id:"q15-2-2",question:"RBAC?",options:["Nic","Role-Based Access Control","Nowy","Plugin"],correctAnswer:1},{id:"q15-2-3",question:"Feature flags?",options:["Nic","Warunkowe wlaczanie funkcji","Nowy","Plugin"],correctAnswer:1},{id:"q15-2-4",question:"Subscription test?",options:["Nic","Upgrade/downgrade flow","Nowy","Plugin"],correctAnswer:1},
      { id: "q15-2-extra-5", question: "Co jest najlepszym pierwszym krokiem przed automatyzacją scenariusza?", options: ["Od razu pisać selektory CSS", "Zdefiniować ryzyko, oczekiwany rezultat i dane wejściowe", "Dodać waitForTimeout", "Uruchomić test tylko lokalnie"], correctAnswer: 1, explanation: "Dobry test zaczyna się od celu i ryzyka, nie od implementacyjnych kliknięć." },
      { id: "q15-2-extra-6", question: "Jaki element najbardziej zwiększa wartość diagnostyczną w temacie: SaaS Dashboard Application Testing?", options: ["Nazwany test.step i attachment z kontekstem", "Więcej losowych timeoutów", "Ukrycie błędów w catch", "Wyłączenie trace w CI"], correctAnswer: 0, explanation: "Nazwane kroki i załączniki skracają analizę awarii w pipeline." },
    ],
    references: [{title:"SaaS Testing Guide",url:"https://martinfowler.com/articles/microservice-testing/"}],
    tipsAndTricks: ["API for tenant setup, UI for verification.","Feature flags: test both on and off states.","Mock integrations (Stripe, Slack) for speed.",
      "Dla tematu 'SaaS Dashboard Application Testing' zapisuj decyzje projektowe obok testu: co sprawdzamy, czego celowo nie sprawdzamy i dlaczego.",
      "Jeżeli awaria w CI wymaga lokalnego odtwarzania bez trace/logów, dodaj diagnostykę zanim dopiszesz kolejne scenariusze.",
      "Najpierw stabilny, czytelny test; dopiero potem skracanie i uogólnianie kodu.",
    ],
    commonMistakes: [{mistake:"No tenant isolation test",solution:"Data leak risk."},{mistake:"No role-based testing",solution:"Permission gaps."},
      { mistake: "Test opisuje implementację zamiast zachowania", solution: "Nazwij scenariusz językiem użytkownika lub kontraktu API, a szczegóły UI ukryj w helperach." },
      { mistake: "Brak informacji diagnostycznych przy awarii", solution: "Dodaj test.step, trace, screenshot, attachment albo log z kluczowymi danymi wejściowymi." },
    ],
  },
};
