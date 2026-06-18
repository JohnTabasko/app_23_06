import type { Lesson } from "../../../renderer/types";
export const lesson15_1: Lesson = {
  id: "15.1", moduleId: 15, title: "E-commerce Application Testing Project", duration: "180 min",
  description: "Kompletny projekt e-commerce: auth, products, cart, checkout, API, visual, security", order: 1, difficulty: "expert",
  tags: ["e-commerce","project","checkout","cart","products","auth"],
  content: {
    objective: `Po lekcji: budujesz kompletny test suite e-commerce: auth, products, cart, checkout, API, visual, security.`,
    theory: `# 15.1: E-commerce Application Testing Project

## Project structure

\`\`\`
ecommerce-tests/
├── pages/ (BasePage, LoginPage, ProductsPage, CartPage, CheckoutPage)
├── tests/ (auth/, products/, cart/, checkout/, api/, visual/, smoke/)
├── fixtures/ (pages.fixture.ts, auth.fixture.ts)
├── utils/ (data-generator.ts, checkout-helper.ts)
└── test-data/ (users.json, products.json)
\`\`\`

## Critical user journeys

| Journey | Path | Priority |
|---------|------|----------|
| Guest browsing | Home → Products → Details | P1 |
| Registration | Register → Verify Email → Login | P0 |
| Purchase | Login → Search → Cart → Checkout → Confirm | P0 |
| Order tracking | Login → Orders → Details | P1 |

## Authentication tests

\`\`\`typescript
test.describe("Authentication @auth", () => {
  test("register new user @smoke", async ({ page }) => {
    await page.goto("/register");
    await page.getByLabel("Email").fill("test" + Date.now() + "@test.pl");
    await page.getByLabel("Password").fill("Secure123!");
    await page.getByRole("button", { name: "Register" }).click();
    await expect(page.locator(".success")).toContainText("Welcome");
  });

  test("login @smoke @critical", async ({ loginPage, dashboardPage }) => {
    await loginPage.goto();
    await loginPage.login(process.env.TEST_USER!, process.env.TEST_PASS!);
    await expect(dashboardPage.welcomeMessage).toBeVisible();
  });

  test("account lockout after 5 fails @security", async ({ loginPage }) => {
    await loginPage.goto();
    for (let i = 0; i < 5; i++) await loginPage.login("test@test.pl", "wrong");
    await loginPage.expectError(/locked|blocked/i);
  });
});
\`\`\`

## Product catalog tests

\`\`\`typescript
test.describe("Product Catalog @products", () => {
  test("listing shows items @smoke", async ({ productsPage }) => {
    await productsPage.goto();
    await expect(productsPage.productCards).toHaveCount(10);
  });
  test("pagination works", async ({ productsPage }) => {
    await productsPage.goto();
    await productsPage.pagination.goToPage(2);
    expect(await productsPage.pagination.getCurrentPage()).toBe(2);
  });
  test("search returns results", async ({ productsPage }) => {
    await productsPage.goto();
    await productsPage.header.search("laptop");
    await expect(productsPage.productCards).toHaveCount(3);
  });
});
\`\`\`

## Cart + Checkout tests

\`\`\`typescript
test.describe("Cart @cart", () => {
  test("add to cart @smoke", async ({ productsPage, cartPage }) => {
    await productsPage.goto();
    await productsPage.addToCart("Laptop Pro");
    await cartPage.goto();
    await expect(cartPage.items).toHaveCount(1);
  });
  test("apply coupon", async ({ cartPage }) => {
    await cartPage.goto();
    await cartPage.applyCoupon("SAVE10");
    await expect(cartPage.discount).toContainText("-10%");
  });
});

test.describe("Checkout @checkout", () => {
  test("complete purchase @critical", async ({ checkoutPage }) => {
    await checkoutPage.goto();
    await checkoutPage.fillShipping({ name: "Jan", address: "Testowa 1", city: "Warszawa", zip: "00-001" });
    await checkoutPage.selectPayment("credit-card");
    await checkoutPage.fillCard({ number: "4242424242424242", expiry: "12/28", cvc: "123" });
    await checkoutPage.placeOrder();
    await expect(page.locator(".order-confirmation")).toBeVisible();
  });
});
\`\`\`

## Rozszerzenie praktyczne

### Jak pracować z tym tematem w prawdziwym projekcie

Ta lekcja nie powinna kończyć się na znajomości składni. W praktyce temat **E-commerce Application Testing Project** warto traktować jako mały proces inżynierski: najpierw określasz ryzyko, potem projektujesz minimalny scenariusz, następnie dodajesz obserwowalność i dopiero na końcu optymalizujesz implementację. Dzięki temu test jest czytelny dla zespołu i łatwy do utrzymania po zmianach w aplikacji.

**Kontekst lekcji:** Kompletny projekt e-commerce: auth, products, cart, checkout, API, visual, security. Przed napisaniem kodu odpowiedz na trzy pytania:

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
    codeExamples: [`async function setupCheckoutTest(page) { const lp = new LoginPage(page); await lp.goto(); await lp.login(process.env.TEST_USER!, process.env.TEST_PASS!); const pp = new ProductsPage(page); await pp.goto(); await pp.addToCart("Laptop"); return new CheckoutPage(page); }`,
      "// Praktyczny szablon: E-commerce Application Testing Project\nimport { test, expect } from '@playwright/test';\n\ntest.describe('E-commerce Application Testing Project', () => {\n  test('realizuje scenariusz z czytelną diagnostyką', async ({ page }, testInfo) => {\n    await test.step('Arrange: przygotuj stan początkowy', async () => {\n      // TODO: utwórz dane testowe przez API albo fixture zamiast polegać na stanie środowiska\n      await page.goto('/');\n    });\n\n    await test.step('Act: wykonaj najważniejszą akcję użytkownika', async () => {\n      // TODO: użyj stabilnych lokatorów: getByRole(), getByTestId(), getByLabel()\n      await page.getByRole('main').waitFor();\n    });\n\n    await test.step('Assert: potwierdź efekt biznesowy', async () => {\n      await expect(page.getByRole('main')).toBeVisible();\n    });\n\n    await testInfo.attach('diagnostic-context', {\n      body: JSON.stringify({ lesson: 'E-commerce Application Testing Project', url: page.url() }, null, 2),\n      contentType: 'application/json',\n    });\n  });\n});",
      "// Helper do utrzymania spójnych testów dla tematu: E-commerce Application Testing Project\ntype CheckResult = { name: string; passed: boolean; details?: string };\n\nexport function summarizeChecks(checks: CheckResult[]) {\n  const failed = checks.filter(check => !check.passed);\n  return {\n    total: checks.length,\n    passed: checks.length - failed.length,\n    failed: failed.length,\n    message: failed.length\n      ? `Niepowodzenia: ${failed.map(f => f.name).join(', ')}`\n      : 'Wszystkie kontrole zakończone sukcesem',\n  };\n}\n\n// Użycie w teście:\n// const summary = summarizeChecks([{ name: 'widoczny nagłówek', passed: true }]);\n// expect(summary.failed).toBe(0);",
    ],
    exercises: [{id:"ex-15-1-1",title:"Project setup",description:"Struktura."},{id:"ex-15-1-2",title:"Auth tests",description:"Login/register."},{id:"ex-15-1-3",title:"Product tests",description:"Catalog/search."},{id:"ex-15-1-4",title:"Cart tests",description:"Add/remove."},{id:"ex-15-1-5",title:"Checkout",description:"Full flow."},{id:"ex-15-1-6",title:"API tests",description:"Endpoints."},{id:"ex-15-1-7",title:"CI/CD",description:"Pipeline."}],
    quiz: [{id:"q15-1-1",question:"Critical path?",options:["Nic","Najwazniejsza sciezka biznesowa","Nowy","Plugin"],correctAnswer:1},{id:"q15-1-2",question:"Checkout flow?",options:["Nic","Shipping -> Payment -> Confirm","Nowy","Plugin"],correctAnswer:1},{id:"q15-1-3",question:"Guest checkout?",options:["Nic","Zakup bez konta","Nowy","Plugin"],correctAnswer:1},{id:"q15-1-4",question:"Cart persistence?",options:["Nic","Zawartosc koszyka po odswiezeniu","Nowy","Plugin"],correctAnswer:1},
      { id: "q15-1-extra-5", question: "Co jest najlepszym pierwszym krokiem przed automatyzacją scenariusza?", options: ["Od razu pisać selektory CSS", "Zdefiniować ryzyko, oczekiwany rezultat i dane wejściowe", "Dodać waitForTimeout", "Uruchomić test tylko lokalnie"], correctAnswer: 1, explanation: "Dobry test zaczyna się od celu i ryzyka, nie od implementacyjnych kliknięć." },
      { id: "q15-1-extra-6", question: "Jaki element najbardziej zwiększa wartość diagnostyczną w temacie: E-commerce Application Testing Project?", options: ["Nazwany test.step i attachment z kontekstem", "Więcej losowych timeoutów", "Ukrycie błędów w catch", "Wyłączenie trace w CI"], correctAnswer: 0, explanation: "Nazwane kroki i załączniki skracają analizę awarii w pipeline." },
    ],
    references: [{title:"Playwright Best Practices",url:"https://playwright.dev/docs/best-practices"}],
    tipsAndTricks: ["API dla setupu, UI dla weryfikacji.","Mock payment gateway w testach.","storageState dla auth reuse.",
      "Dla tematu 'E-commerce Application Testing Project' zapisuj decyzje projektowe obok testu: co sprawdzamy, czego celowo nie sprawdzamy i dlaczego.",
      "Jeżeli awaria w CI wymaga lokalnego odtwarzania bez trace/logów, dodaj diagnostykę zanim dopiszesz kolejne scenariusze.",
      "Najpierw stabilny, czytelny test; dopiero potem skracanie i uogólnianie kodu.",
    ],
    commonMistakes: [{mistake:"Brak API setup",solution:"Wolne testy przez UI login."},{mistake:"Brak test data cleanup",solution:"Dane zostaja w systemie."},
      { mistake: "Test opisuje implementację zamiast zachowania", solution: "Nazwij scenariusz językiem użytkownika lub kontraktu API, a szczegóły UI ukryj w helperach." },
      { mistake: "Brak informacji diagnostycznych przy awarii", solution: "Dodaj test.step, trace, screenshot, attachment albo log z kluczowymi danymi wejściowymi." },
    ],
  },
};
