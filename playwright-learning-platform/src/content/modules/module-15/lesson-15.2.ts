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
\`\`\``,
    codeExamples: [`const respA = await request.post("/api/login", { data: { email: "admin@org-a.com", password: "pass" } });
const tokenA = (await respA.json()).token;
const crossResp = await request.get("/api/admin/org-b", { headers: { Authorization: "Bearer " + tokenA } });
expect(crossResp.status()).toBe(403); // cross-tenant blocked`],
    exercises: [{id:"ex-15-2-1",title:"Tenant isolation",description:"Test."},{id:"ex-15-2-2",title:"Subscriptions",description:"Upgrade/cancel."},{id:"ex-15-2-3",title:"RBAC",description:"Admin/user/manager."},{id:"ex-15-2-4",title:"Dashboard",description:"Widgets + tables."},{id:"ex-15-2-5",title:"Feature flags",description:"Beta features."},{id:"ex-15-2-6",title:"Real-time",description:"WebSocket."}],
    quiz: [{id:"q15-2-1",question:"Multi-tenancy?",options:["Nic","Jeden system, wielu klientow","Nowy","Plugin"],correctAnswer:1},{id:"q15-2-2",question:"RBAC?",options:["Nic","Role-Based Access Control","Nowy","Plugin"],correctAnswer:1},{id:"q15-2-3",question:"Feature flags?",options:["Nic","Warunkowe wlaczanie funkcji","Nowy","Plugin"],correctAnswer:1},{id:"q15-2-4",question:"Subscription test?",options:["Nic","Upgrade/downgrade flow","Nowy","Plugin"],correctAnswer:1}],
    references: [{title:"SaaS Testing Guide",url:"https://martinfowler.com/articles/microservice-testing/"}],
    tipsAndTricks: ["API for tenant setup, UI for verification.","Feature flags: test both on and off states.","Mock integrations (Stripe, Slack) for speed."],
    commonMistakes: [{mistake:"No tenant isolation test",solution:"Data leak risk."},{mistake:"No role-based testing",solution:"Permission gaps."}],
  },
};
