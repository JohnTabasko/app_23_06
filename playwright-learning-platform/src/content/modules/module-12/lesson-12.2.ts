import type { Lesson } from "../../../renderer/types";
export const lesson12_2: Lesson = {
  id: "12.2", moduleId: 12, title: "Zaawansowane wzorce POM", duration: "90 min",
  description: "Composition, Decorator, Strategy, Repository, Journey — pattern selection guide", order: 2, difficulty: "advanced", tags: ["POM","composition","decorator","strategy","repository","journey"],
  content: {
    objective: `Po lekcji: wybierasz i stosujesz composition, decorator, strategy, repository, journey patterns.`,
    theory: `# 12.2: Zaawansowane wzorce POM

## Composition > Inheritance

\`\`\`typescript
export class ProductsPage {
  readonly header: HeaderComponent;
  readonly table: TableComponent;
  readonly pagination: PaginationComponent;
  constructor(page: Page) {
    this.header = new HeaderComponent(page.locator('header'));
    this.table = new TableComponent(page.locator('table'));
    this.pagination = new PaginationComponent(page.locator('.pagination'));
  }
}
\`\`\`

**Dlaczego?** Composition (has-a) jest elastyczniejsza niż inheritance (is-a). Łatwo podmienić komponent, trudniej zmienić hierarchię klas.

## Decorator Pattern — dodawanie funkcjonalności bez modyfikacji

\`\`\`typescript
function logAction(target: any, key: string, desc: PropertyDescriptor) {
  const orig = desc.value;
  desc.value = async function(...args: any[]) {
    console.log('Action: ' + key + '(' + args.join(',') + ')');
    return orig.apply(this, args);
  };
  return desc;
}
class LoginPage { @logAction async login(e: string, p: string) {} }
\`\`\`

## Strategy Pattern — wymienne algorytmy

\`\`\`typescript
interface PaymentStrategy { pay(page: Page, amount: number): Promise<void>; }
class CreditCardPayment implements PaymentStrategy { /* ... */ }
class PayPalPayment implements PaymentStrategy { /* ... */ }
// Użycie: await checkout.completePayment(new CreditCardPayment(), 100);
\`\`\`
**Dlaczego?** Zamiast if-owania typu płatności, każda strategia to osobna klasa. Nowa strategia = nowa klasa, zero zmian w istniejącym kodzie.

## Repository Pattern — abstrakcja dostępu do danych

\`\`\`typescript
class UserRepository {
  constructor(private req: APIRequestContext) {}
  async getById(id: number) { return (await this.req.get('/api/users/'+id)).json(); }
  async create(data: any) { return (await this.req.post('/api/users',{data})).json(); }
}
\`\`\`

## Journey Pattern — enkapsulacja przepływu biznesowego

\`\`\`typescript
class PurchaseJourney {
  async completePurchase(user: User, product: string): Promise<string> {
    await this.loginPage.login(user.email, user.password);
    await this.productsPage.addToCart(product);
    await this.checkoutPage.placeOrder();
    return await this.confirmationPage.getOrderNumber();
  }
}
\`\`\`

## Pattern selection guide

| Problem | Wzorzec |
|---------|---------|
| Shared functionality across pages | Composition / BasePage |
| Cross-cutting concerns (logging, retry) | Decorator |
| Interchangeable algorithms | Strategy |
| Data access abstraction | Repository |
| Multi-step business flow | Journey |
| Complex object construction | Builder / Factory |`,
    codeExamples: [`// Composition
export class DashboardPage {
  readonly header: HeaderComponent;
  readonly sidebar: SidebarComponent;
  constructor(page: Page) {
    this.header = new HeaderComponent(page.locator('header'));
    this.sidebar = new SidebarComponent(page.locator('.sidebar'));
  }
}`,`// Repository
class UserRepository {
  constructor(private req: APIRequestContext) {}
  async getById(id: number) { return (await this.req.get('/api/users/'+id)).json(); }
}`], exercises: [
      { id: "ex-12-2-1", title: "Composition Pattern", description: "Przerob swoj BasePage (inheritance) na kompozycje komponentow: Header, Sidebar, Table." },
      { id: "ex-12-2-2", title: "Decorator Pattern", description: "Zaimplementuj dekorator @logAction. Dodaj logowanie do 3 kluczowych metod POM." },
      { id: "ex-12-2-3", title: "Strategy Pattern", description: "Stworz interfejs PaymentStrategy i 2 implementacje. Uzyj w tescie checkout." },
      { id: "ex-12-2-4", title: "Repository Pattern", description: "Stworz UserRepository z metoda getById i create. Uzyj w testach zamiast bezposrednich API calli." },
      { id: "ex-12-2-5", title: "Journey Pattern", description: "Zamien 3 osobne testy na jeden PurchaseJourney. Czy kod jest czytelniejszy?" },
      { id: "ex-12-2-6", title: "Pattern Selection", description: "Dla 5 sytuacji w Twoim projekcie wybierz odpowiedni wzorzec. Uzasadnij wybor." }
    ], quiz: [
      { id: "q12-2-1", question: "Composition vs Inheritance - ktore lepsze w POM?", options: ["Inheritance zawsze", "Composition (has-a > is-a)", "To samo", "Zadne"], correctAnswer: 1 },
      { id: "q12-2-2", question: "Decorator Pattern sluzy do:", options: ["Nic", "Dodawania funkcjonalnosci bez modyfikacji klasy", "Usuwania kodu", "Testowania"], correctAnswer: 1 },
      { id: "q12-2-3", question: "Strategy Pattern umozliwia:", options: ["Nic", "Wymienne algorytmy (np. rozne metody platnosci)", "Szybsze testy", "Mniej kodu"], correctAnswer: 1 },
      { id: "q12-2-4", question: "Repository Pattern:", options: ["Nic", "Abstrakcja dostepu do danych (API, DB)", "Nowy framework", "Plugin"], correctAnswer: 1 },
      { id: "q12-2-5", question: "Journey Pattern enkapsuluje:", options: ["Pojedyncza akcje", "Wieloetapowy przeplyw biznesowy", "Selektor", "Nic"], correctAnswer: 1 },
      { id: "q12-2-6", question: "Cross-cutting concerns (logowanie, retry) obsluguje:", options: ["Strategy", "Decorator", "Repository", "Journey"], correctAnswer: 1 },
      { id: "q12-2-7", question: "Kiedy uzyc Factory Pattern?", options: ["Nigdy", "Kompleksowe tworzenie obiektow testowych", "Zawsze", "Tylko w unit testach"], correctAnswer: 1 },
      { id: "q12-2-8", question: "Ktory wzorzec dla shared functionality across pages?", options: ["Strategy", "Composition / BasePage", "Repository", "Journey"], correctAnswer: 1 }
    ],
    references: [
      { title: "Refactoring.Guru - Design Patterns", url: "https://refactoring.guru/design-patterns" },
      { title: "Playwright POM Guide", url: "https://playwright.dev/docs/pom" },
      { title: "TypeScript Decorators", url: "https://www.typescriptlang.org/docs/handbook/decorators.html" }
    ], tipsAndTricks: ["Composition > inheritance w POM.","Journey idealny dla E2E.","Repository ukrywa API."], commonMistakes: [
      { mistake: "Inheritance-heavy POM", solution: "BasePage z 50 metodami. Composition daje elastycznosc. Kazdy komponent osobno." },
      { mistake: "Brak pattern selection guide", solution: "Uzywasz zawsze tego samego wzorca. Dobierz wzorzec do problemu." },
      { mistake: "God Object w Journey Pattern", solution: "Journey z 20 krokami. Podziel na mniejsze journey." },
      { mistake: "Repository tylko dla API", solution: "Repository moze abstrahowac od API, DB, plikow, mockow. To warstwa abstrakcji." }
    ],
  },
};
