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
\`\`\``,
    codeExamples: [`async function setupCheckoutTest(page) { const lp = new LoginPage(page); await lp.goto(); await lp.login(process.env.TEST_USER!, process.env.TEST_PASS!); const pp = new ProductsPage(page); await pp.goto(); await pp.addToCart("Laptop"); return new CheckoutPage(page); }`],
    exercises: [{id:"ex-15-1-1",title:"Project setup",description:"Struktura."},{id:"ex-15-1-2",title:"Auth tests",description:"Login/register."},{id:"ex-15-1-3",title:"Product tests",description:"Catalog/search."},{id:"ex-15-1-4",title:"Cart tests",description:"Add/remove."},{id:"ex-15-1-5",title:"Checkout",description:"Full flow."},{id:"ex-15-1-6",title:"API tests",description:"Endpoints."},{id:"ex-15-1-7",title:"CI/CD",description:"Pipeline."}],
    quiz: [{id:"q15-1-1",question:"Critical path?",options:["Nic","Najwazniejsza sciezka biznesowa","Nowy","Plugin"],correctAnswer:1},{id:"q15-1-2",question:"Checkout flow?",options:["Nic","Shipping -> Payment -> Confirm","Nowy","Plugin"],correctAnswer:1},{id:"q15-1-3",question:"Guest checkout?",options:["Nic","Zakup bez konta","Nowy","Plugin"],correctAnswer:1},{id:"q15-1-4",question:"Cart persistence?",options:["Nic","Zawartosc koszyka po odswiezeniu","Nowy","Plugin"],correctAnswer:1}],
    references: [{title:"Playwright Best Practices",url:"https://playwright.dev/docs/best-practices"}],
    tipsAndTricks: ["API dla setupu, UI dla weryfikacji.","Mock payment gateway w testach.","storageState dla auth reuse."],
    commonMistakes: [{mistake:"Brak API setup",solution:"Wolne testy przez UI login."},{mistake:"Brak test data cleanup",solution:"Dane zostaja w systemie."}],
  },
};
