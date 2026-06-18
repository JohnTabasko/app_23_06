import type { Lesson } from "../../../renderer/types";
export const lesson6_6: Lesson = {
  id: "6.6", moduleId: 6, title: "POM z Fixtures", duration: "75 min",
  description: "PageObject jako fixture, Application fixture, auto-fixtures, worker-scoped, migracja z new PageObject()", order: 6, difficulty: "intermediate", tags: ["fixtures","POM","test-extend","auto-fixture","application-fixture"],
  content: {
    objective: `Po ukończeniu tej lekcji będziesz umiał:
- Zamieniać PageObjects na fixtures z test.extend() — czystszy kod, automatyczny lifecycle
- Tworzyć Application fixture z centralnym dostępem do wszystkich stron
- Używać auto-fixtures (auto: true) do automatycznego setupu
- Stosować worker-scoped fixtures dla wydajności
- Migrować istniejące testy z new PageObject() na fixtures`,
    theory: `# 6.6: POM z Fixtures

## Po co łączyć POM z Fixtures?

Bez fixtures musisz w każdym teście ręcznie tworzyć PageObjects: \`new LoginPage(page)\`. Z fixtures — wstrzykujesz gotowy PageObject jako parametr testu. To nie tylko czyściej wygląda, ale też daje:

1. **Automatyczny lifecycle** — kod przed \`use()\` to setup, kod po \`use()\` to teardown
2. **Type-safety** — TypeScript zna typy fixture parameters, autouzupełnianie w IDE
3. **DRY** — nie powtarzasz \`new LoginPage(page)\` w każdym teście
4. **Testowalność** — fixture można podmienić w testach jednostkowych

\`\`\`typescript
// ❌ Bez fixtures — ręczne tworzenie w każdym teście
import { test } from '@playwright/test';
test('login', async ({ page }) => {
  const loginPage = new LoginPage(page);  // powtarza się w każdym teście!
  await loginPage.goto();
});

// ✅ Z fixtures — automatyczne wstrzykiwanie
import { test } from '../fixtures/pages.fixture';
test('login', async ({ loginPage }) => {  // gotowy PageObject!
  await loginPage.goto();
});
\`\`\`

## Podstawowa page fixture — krok po kroku

\`\`\`typescript
// fixtures/pages.fixture.ts
import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';

// 1. Zdefiniuj typy dla fixture — TypeScript będzie znał typy parametrów
type PageFixtures = {
  loginPage: LoginPage;
  dashboardPage: DashboardPage;
};

// 2. Rozszerz base test o własne fixtures
export const test = base.extend<PageFixtures>({
  loginPage: async ({ page }, use) => {
    // Setup: stwórz PageObject PRZED testem
    const loginPage = new LoginPage(page);
    // Przekaż do testu (test wykonuje się w tym momencie)
    await use(loginPage);
    // Teardown: kod po use() wykonuje się PO teście (opcjonalnie)
    // np. await loginPage.cleanup();
  },

  dashboardPage: async ({ page }, use) => {
    await use(new DashboardPage(page));
  },
});

// 3. Re-eksportuj expect
export { expect };
\`\`\`

## Użycie w testach

\`\`\`typescript
// testy/login.spec.ts
import { test, expect } from '../fixtures/pages.fixture';

test('logowanie i dashboard', async ({ loginPage, dashboardPage }) => {
  await loginPage.goto();
  await loginPage.login('admin', 'pass');
  await expect(dashboardPage.welcomeMessage).toBeVisible();
});
\`\`\`

## Application fixture — centralny dostęp do wszystkich stron

Zamiast wstrzykiwać każdą stronę osobno (loginPage, productsPage, checkoutPage...), możesz stworzyć **Application fixture** — jeden obiekt z dostępem do wszystkich stron:

\`\`\`typescript
class Application {
  public login: LoginPage;
  public products: ProductsPage;
  public checkout: CheckoutPage;
  public admin: AdminPage;

  constructor(page: Page) {
    this.login = new LoginPage(page);
    this.products = new ProductsPage(page);
    this.checkout = new CheckoutPage(page);
    this.admin = new AdminPage(page);
  }
}

type AppFixtures = { app: Application };

export const test = base.extend<AppFixtures>({
  app: async ({ page }, use) => {
    await use(new Application(page));
  },
});

// Użycie — jeden fixture, dostęp do wszystkiego
test('kompletny przepływ', async ({ app }) => {
  await app.login.goto();
  await app.login.login('admin', 'pass');
  await app.products.addToCart('Laptop');
  await app.checkout.placeOrder();
});
\`\`\`

**Zaleta**: 1 parametr zamiast 4. **Wada**: wszystkie strony są tworzone od razu, nawet jeśli test używa tylko jednej (można rozwiązać przez lazy gettery).

## Auto-fixture — dostępny automatycznie w każdym teście

Fixture z opcją \`auto: true\` jest automatycznie dostępny — nie musisz go deklarować w parametrach testu. Idealne dla loggerów, metryk, konfiguracji:

\`\`\`typescript
type WorkerFixtures = { logger: Logger };

export const test = base.extend<{}, WorkerFixtures>({
  logger: [async ({}, use) => {
    const logger = new Logger();
    await use(logger);
  }, { auto: true }], // auto — dostępny w każdym teście!
});

// Nie deklarujesz logger w parametrach — jest dostępny automatycznie
test('test z loggerem', async ({ page }) => {
  // logger działa w tle bez deklarowania
});
\`\`\`

## Worker-scoped fixture — współdzielony między testami

Fixture z \`scope: 'worker'\` jest tworzony RAZ na worker i współdzielony przez wszystkie testy w tym workerze. Idealne dla drogich zasobów (baza danych, shared context):

\`\`\`typescript
type WorkerFixtures = { sharedContext: BrowserContext };

export const test = base.extend<{}, WorkerFixtures>({
  sharedContext: [async ({ browser }, use) => {
    const context = await browser.newContext();
    await use(context);      // ten sam context dla wszystkich testów w workerze
    await context.close();   // cleanup po wszystkich testach
  }, { scope: 'worker' }],  // ← worker scope!
});

// Test 1 i Test 2 w tym samym workerze współdzielą sharedContext
test('test 1', async ({ sharedContext }) => {
  const page = await sharedContext.newPage(); // szybkie — context już istnieje
});
test('test 2', async ({ sharedContext }) => {
  const page = await sharedContext.newPage(); // ten sam context!
});
\`\`\`

## Migracja krok po kroku: new PageObject() → Fixtures

1. **Krok 1**: Wydziel fixtures do \`fixtures/pages.fixture.ts\`
2. **Krok 2**: Zmień importy w testach: \`@playwright/test\` → \`../fixtures/pages.fixture\`
3. **Krok 3**: Usuń \`new LoginPage(page)\` z testów — użyj parametru
4. **Krok 4**: Dodaj typy TypeScript dla autouzupełniania w IDE`,
    codeExamples: [`import { test, expect } from './fixtures/pages.fixture';
test.describe('E2E: zakup', () => {
  test('pełny flow', async ({ loginPage, productsPage, checkoutPage }) => {
    await loginPage.goto().login('user@test.pl', 'pass');
    await productsPage.addToCart('Laptop');
    await checkoutPage.placeOrder();
    await expect(checkoutPage.confirmation).toBeVisible();
  });
});`], exercises: [
      { id: "ex-6-6-1", title: "Page Fixture", description: "Stworz fixture dla LoginPage. Test nie tworzy recznie page objectu - dostaje gotowy przez parametr." },
      { id: "ex-6-6-2", title: "Application Fixture", description: "Zbuduj fixture App z wszystkimi stronami. Test dostaje app.loginPage, app.checkoutPage itd." },
      { id: "ex-6-6-3", title: "Scoped Fixtures", description: "Stworz worker-scoped fixture dla bazy danych. Uzyj w 5 testach - czy inicjalizuje sie tylko raz?" },
      { id: "ex-6-6-4", title: "Static vs Instance", description: "Porownaj fixture POM (instance per test) vs static POM. Kiedy ktore?" },
      { id: "ex-6-6-5", title: "Cleanup w fixture", description: "Dodaj kod po use() do sprzatania danych testowych. Sprawdz czy wykonuje sie po tescie." },
      { id: "ex-6-6-6", title: "Merge fixtures", description: "Polacz 3 osobne fixtures w jeden obiekt. Uzyj test.extend z merge." }
    ], quiz: [
      { id: "q6-6-1", question: "Co daje fixture POM?", options: ["Nic", "Test dostaje gotowe strony przez parametr", "Szybsze testy", "Mniej kodu"], correctAnswer: 1 },
      { id: "q6-6-2", question: "Application fixture to:", options: ["Nic", "Jeden obiekt z wszystkimi stronami", "Nowy framework", "Plugin"], correctAnswer: 1 },
      { id: "q6-6-3", question: "Kod po use() w fixture:", options: ["Nie wykonuje sie", "Automatyczny cleanup", "Jest ignorowany", "Tylko na CI"], correctAnswer: 1 },
      { id: "q6-6-4", question: "Worker-scoped fixture:", options: ["Nic", "Jeden raz na worker - oszczednosc zasobow", "Kazdy test", "Tylko lokalnie"], correctAnswer: 1 },
      { id: "q6-6-5", question: "test.extend() sluzy do:", options: ["Nic", "Rozszerzania testow o wlasne fixtures", "Szybszych testow", "Mniej kodu"], correctAnswer: 1 },
      { id: "q6-6-6", question: "Fixture vs reczne new Page():", options: ["To samo", "Fixture = automatyczne zarzadzanie cyklem zycia", "new jest lepsze", "Bez roznicy"], correctAnswer: 1 },
      { id: "q6-6-7", question: "Kiedy static POM zamiast fixture?", options: ["Nigdy", "Proste testy, jeden worker, brak wspoldzielenia stanu", "Zawsze", "Tylko unit testy"], correctAnswer: 1 },
      { id: "q6-6-8", question: "Co sie stanie bez kodu po use()?", options: ["Nic", "Brak cleanup - wycieki pamieci/danych", "Testy przejda", "Lepsza wydajnosc"], correctAnswer: 1 }
    ],
    references: [
      { title: "Playwright Fixtures Guide", url: "https://playwright.dev/docs/test-fixtures" },
      { title: "Playwright POM with Fixtures", url: "https://playwright.dev/docs/pom" },
      { title: "Playwright Test Extend", url: "https://playwright.dev/docs/api/class-test#test-extend" }
    ], tipsAndTricks: ["💡 Fixtures z POM to najczystszy pattern — testy dostają gotowe strony bez ręcznego tworzenia.","💡 Application fixture — jeden obiekt, dostęp do wszystkich stron. Idealny dla dużych testów E2E.","💡 Kod po use() to automatyczny cleanup — nie potrzebujesz afterEach do sprzątania.","💡 Worker-scoped dla drogich zasobów (DB, sharedContext) — oszczędność pamięci i czasu."], commonMistakes: [
      { mistake: "Wszystkie fixtures test-scoped", solution: "Ciezka inicjalizacja w kazdym tescie. Drogie zasoby (DB, sharedContext) daj jako worker-scoped." },
      { mistake: "Kod po use() pominiety", solution: "Brak cleanup prowadzi do wyciekow. ZAWSZE sprzataj zasoby po use()." },
      { mistake: "Reczne tworzenie POM zamiast fixtures", solution: "new LoginPage(page) w 50 testach. Fixture robi to raz. Latwiejsze utrzymanie." }
    ],
  },
};
