import type { Lesson } from "../../../renderer/types";
export const lesson6_4: Lesson = {
  id: "6.4", moduleId: 6, title: "Zaawansowane wzorce POM", duration: "120 min",
  description: "Page Factory, Fluent API, Journey Pattern, Facade, Strategy, Builder, Dependency Injection", order: 4, difficulty: "intermediate", tags: ["page-factory","fluent","journey","facade","strategy","builder","DI"],
  content: {
    objective: `Po ukończeniu tej lekcji będziesz umiał:
- Implementować Page Factory z lazy initialization i cachingiem
- Tworzyć Fluent Page Objects z method chaining
- Budować Journey Pattern dla wieloetapowych przepływów biznesowych
- Stosować Facade, Strategy i Builder pattern w POM
- Wybierać odpowiedni wzorzec dla danego problemu`,
    theory: `# 6.4: Zaawansowane wzorce POM

## Page Factory — lazy initialization + cache

Page Factory rozwiązuje problem: "nie chcę tworzyć wszystkich Page Objectów na początku testu, tylko wtedy gdy są potrzebne". Dodatkowo cache'uje instancje — drugie wywołanie \`getLoginPage()\` zwróci tę samą instancję, nie tworzy nowej.

**Kiedy użyć?** Gdy test używa 3+ stron i nie wszystkie są potrzebne od razu. Oszczędza pamięć i czas inicjalizacji.

\`\`\`typescript
class PageFactory {
  private cache = new Map<string, any>();

  constructor(private page: Page) {}

  getLoginPage(): LoginPage {
    if (!this.cache.has('login')) {
      this.cache.set('login', new LoginPage(this.page));
    }
    return this.cache.get('login');
  }

  getProductsPage(): ProductsPage {
    if (!this.cache.has('products')) {
      this.cache.set('products', new ProductsPage(this.page));
    }
    return this.cache.get('products');
  }

  getCheckoutPage(): CheckoutPage {
    if (!this.cache.has('checkout')) {
      this.cache.set('checkout', new CheckoutPage(this.page));
    }
    return this.cache.get('checkout');
  }
}

// Użycie — jedna instancja factory, dostęp do wszystkich stron
const pages = new PageFactory(page);
await pages.getLoginPage().goto();
await pages.getLoginPage().login('admin', 'pass');
await pages.getProductsPage().addToCart('Laptop');
\`\`\`

## Fluent Page Objects — method chaining

Fluent API sprawia że testy czytają się jak scenariusz: "idź do strony logowania, wypełnij email, kliknij login". Każda metoda zwraca \`this\` (lub nową stronę), umożliwiając łańcuchowe wywołania.

**Kiedy użyć?** Gdy czytelność łańcucha \`.goto().fillEmail().click()\` jest ważniejsza niż prostota. Świetne dla sekwencji akcji które zawsze wykonuje się razem.

\`\`\`typescript
class FluentLoginPage {
  constructor(private page: Page) {}

  async goto(): Promise<FluentLoginPage> {
    await this.page.goto('/login');
    return this; // zwróć siebie — umożliwia łańcuchowanie
  }

  async fillEmail(email: string): Promise<FluentLoginPage> {
    await this.page.getByTestId('email').fill(email);
    return this;
  }

  async fillPassword(password: string): Promise<FluentLoginPage> {
    await this.page.getByTestId('password').fill(password);
    return this;
  }

  // Zwraca NOWĄ stronę — przejście do następnego etapu
  async clickLogin(): Promise<FluentDashboardPage> {
    await this.page.getByTestId('submit').click();
    await this.page.waitForURL('**/dashboard');
    return new FluentDashboardPage(this.page);
  }
}

// Użycie — czytelny łańcuch jak scenariusz
const dashboard = await new FluentLoginPage(page)
  .goto()
  .fillEmail('admin@test.pl')
  .fillPassword('pass')
  .clickLogin();

await expect(dashboard.welcomeMessage).toBeVisible();
\`\`\`

## Journey Pattern — enkapsulacja przepływu biznesowego

Journey Pattern enkapsuluje **cały wieloetapowy proces biznesowy** w jednej klasie. Zamiast rozrzucać kroki purchase po wielu testach, masz jedną metodę \`completePurchase()\`. To najwyższy poziom abstrakcji w POM.

**Kiedy użyć?** Dla złożonych, powtarzalnych przepływów (zakup, rejestracja, onboarding). Gdy ten sam flow jest testowany w 3+ testach.

\`\`\`typescript
class PurchaseJourney {
  private loginPage: LoginPage;
  private productsPage: ProductsPage;
  private cartPage: CartPage;
  private checkoutPage: CheckoutPage;
  private confirmationPage: ConfirmationPage;

  constructor(private page: Page) {
    this.loginPage = new LoginPage(page);
    this.productsPage = new ProductsPage(page);
    this.cartPage = new CartPage(page);
    this.checkoutPage = new CheckoutPage(page);
    this.confirmationPage = new ConfirmationPage(page);
  }

  // Jedna metoda — cały przepływ biznesowy
  async completePurchase(user: User, product: string): Promise<string> {
    await this.loginPage.goto();
    await this.loginPage.login(user.email, user.password);

    await this.productsPage.search(product);
    await this.productsPage.addToCart(product);

    await this.cartPage.goto();
    await this.cartPage.proceedToCheckout();

    await this.checkoutPage.fillShipping(user.address);
    await this.checkoutPage.selectPayment('credit-card');
    await this.checkoutPage.placeOrder();

    return await this.confirmationPage.getOrderNumber();
  }
}

// Test — jednolinijkowiec!
test('kompletny zakup', async ({ page }) => {
  const journey = new PurchaseJourney(page);
  const orderId = await journey.completePurchase(
    { email: 'test@test.pl', password: 'pass', address: 'Testowa 1' },
    'Laptop'
  );
  expect(orderId).toBeTruthy();
});
\`\`\`

## Strategy Pattern — wymienne algorytmy

Gdy masz kilka sposobów wykonania tej samej operacji (np. różne metody płatności), Strategy Pattern pozwala je wymieniać bez zmiany kodu testu.

\`\`\`typescript
interface PaymentStrategy {
  pay(page: Page, amount: number): Promise<void>;
}

class CreditCardPayment implements PaymentStrategy {
  async pay(page: Page, amount: number) {
    await page.getByTestId('card-number').fill('4242424242424242');
    await page.getByTestId('expiry').fill('12/28');
    await page.getByTestId('cvc').fill('123');
    await page.getByTestId('pay-btn').click();
  }
}

class PayPalPayment implements PaymentStrategy {
  async pay(page: Page, amount: number) {
    await page.getByTestId('paypal-btn').click();
    const popup = await page.waitForEvent('popup');
    await popup.getByTestId('confirm').click();
  }
}

class BankTransferPayment implements PaymentStrategy {
  async pay(page: Page, amount: number) {
    await page.getByTestId('transfer-btn').click();
    await expect(page.locator('.transfer-details')).toBeVisible();
  }
}

// Użycie — strategia wybierana dynamicznie
class CheckoutPage {
  async completePayment(strategy: PaymentStrategy, amount: number) {
    await strategy.pay(this.page, amount);
  }
}

// Testy — wymienne strategie
test('płatność kartą', async () => {
  await checkout.completePayment(new CreditCardPayment(), 100);
});
test('płatność PayPal', async () => {
  await checkout.completePayment(new PayPalPayment(), 100);
});
\`\`\`

## Builder Pattern — konstruowanie złożonych obiektów

\`\`\`typescript
class UserBuilder {
  private data: any = {};
  withName(n: string): this { this.data.name = n; return this; }
  withEmail(e: string): this { this.data.email = e; return this; }
  asAdmin(): this { this.data.role = 'admin'; return this; }
  build(): User {
    return {
      name: this.data.name || 'Test',
      email: this.data.email || 't@t.pl',
      role: this.data.role || 'user'
    };
  }
}
const admin = new UserBuilder().withName('Jan').asAdmin().build();
\`\`\`

## Kiedy który wzorzec?

| Problem | Wzorzec | Sygnał że potrzebujesz |
|---------|---------|----------------------|
| Dużo stron, leniwe tworzenie | **Page Factory** | Test używa 3+ stron, nie wszystkie od razu |
| Czytelny łańcuch akcji | **Fluent API** | Sekwencja zawsze wykonywana razem |
| Wieloetapowy proces biznesowy | **Journey** | Ten sam flow w 3+ testach |
| Uproszczenie złożonego interfejsu | **Facade** | 5+ kroków do wykonania jednej operacji |
| Wymienne algorytmy | **Strategy** | if-owanie typu płatności/dostawy |
| Konstrukcja złożonych obiektów | **Builder** | Obiekt ma 5+ opcjonalnych pól |

## Rozdział podręcznikowy

### Wprowadzenie

Zagadnienie **Zaawansowane wzorce POM** należy rozumieć nie jako pojedynczą technikę, lecz jako fragment większego systemu jakości. W profesjonalnym projekcie tester full stack porusza się pomiędzy wymaganiami biznesowymi, kodem aplikacji, interfejsem użytkownika, API, bazą danych, środowiskiem uruchomieniowym i procesem dostarczania. Ta lekcja mieści się w obszarze **architektury kodu testowego i danych testowych**, a więc koncentruje się na utrzymywalności, separacji odpowiedzialności oraz przewidywalnym zarządzaniu danymi.

Zakres lekcji można streścić następująco: Page Factory, Fluent API, Journey Pattern, Facade, Strategy, Builder, Dependency Injection.

### Definicja i podstawy teoretyczne

W sensie inżynierskim omawiane zagadnienie jest sposobem ograniczania niepewności. Test nie jest jedynie skryptem, który „klika” albo „wysyła żądanie”; jest sformalizowaną hipotezą o zachowaniu systemu. Gdy hipoteza zostaje spełniona, zyskujemy uzasadnione zaufanie. Gdy zostaje obalona, otrzymujemy sygnał diagnostyczny, który powinien prowadzić do przyczyny problemu.

Dlatego każde rozwiązanie testowe powinno zawierać trzy warstwy:

1. **Warstwę intencji** – jasno sformułowane ryzyko lub wymaganie, które chcemy sprawdzić.
2. **Warstwę wykonania** – kod, dane i środowisko potrzebne do przeprowadzenia sprawdzenia.
3. **Warstwę obserwacji** – asercje, logi, raporty, zrzuty ekranu, ślady wykonania i metryki pozwalające zrozumieć wynik.

Dopiero połączenie tych trzech warstw tworzy test wartościowy. Sam kod bez intencji jest trudny w utrzymaniu; sama intencja bez obserwowalności nie pomaga w diagnozie; obserwowalność bez poprawnego scenariusza generuje szum.

### Stopniowanie złożoności

Na początku wystarcza proste sprawdzenie szczęśliwej ścieżki. Następnie należy dodać przypadki brzegowe, scenariusze negatywne i kontrolę zachowania w warunkach niepełnej dostępności zależności. W dojrzałym projekcie dochodzi jeszcze wymiar utrzymaniowy: koszt uruchomienia, stabilność w CI, czytelność raportu i zgodność z przyjętą strategią testów.

Dobry tester nie pyta wyłącznie: „czy potrafię to zautomatyzować?”. Pyta raczej: „na którym poziomie testu uzyskam najwięcej informacji przy najmniejszym koszcie utrzymania?”. Czasem odpowiedzią będzie test jednostkowy, czasem kontraktowy, czasem eksploracja manualna, a czasem pełny scenariusz end-to-end.

### Praktyczny przykład

Poniższy przykład pokazuje styl, do którego warto dążyć: nazwy opisują intencję, kroki porządkują narrację, a asercje weryfikują rezultat istotny z punktu widzenia użytkownika lub kontraktu systemu.

\`\`\`typescript
import { test, expect } from '@playwright/test';

test('Zaawansowane wzorce POM: scenariusz opisany językiem domeny', async ({ page }, testInfo) => {
  await test.step('Przygotowanie danych i kontekstu', async () => {
    testInfo.annotations.push({ type: 'risk', description: 'opis ryzyka biznesowego' });
  });

  await test.step('Wykonanie działania użytkownika', async () => {
    await page.goto('/');
  });

  await test.step('Weryfikacja rezultatu', async () => {
    await expect(page.getByRole('main')).toBeVisible();
  });
});
\`\`\`

Zwróć uwagę, że przykład nie próbuje ukryć znaczenia testu w przypadkowych helperach. Najpierw widzimy cel, potem działanie, a na końcu kryterium oceny. Taka struktura ułatwia code review i pozwala nowej osobie w zespole zrozumieć sens testu bez długiego śledzenia implementacji.

### Studium przypadku

Wyobraź sobie zespół rozwijający platformę sprzedażową. Po wdrożeniu nowej wersji aplikacji klienci zgłaszają, że część zamówień znika z widoku historii, choć płatność została pobrana. Zespół ma test end-to-end sprawdzający złożenie zamówienia, ale test kończy się na komunikacie „Dziękujemy za zakup”. Nie weryfikuje zapisu w bazie, zdarzenia wysłanego do kolejki ani spójności odpowiedzi API.

W takiej sytuacji test daje fałszywe poczucie bezpieczeństwa. Profesjonalne podejście polegałoby na rozbiciu ryzyka na kilka warstw: kontrakt API, integralność danych, zdarzenie domenowe, widoczność w interfejsie i obserwowalność przepływu. Dzięki temu awaria nie jest tajemniczym „flakiem”, lecz konkretną niezgodnością na jednym z poziomów systemu.

### Najlepsze praktyki

- Formułuj nazwy testów językiem domeny, nie językiem implementacji.
- Zaczynaj od ryzyka, a dopiero potem wybieraj narzędzie.
- Utrzymuj testy niezależne od kolejności wykonania i współdzielonego stanu.
- Zastępuj stałe opóźnienia oczekiwaniem na znaczący stan systemu.
- Dodawaj diagnostykę proporcjonalną do kosztu awarii: trace, logi, identyfikatory korelacyjne, załączniki i metryki.
- Uzgadniaj konwencje w zespole: nazewnictwo, strukturę katalogów, sposób przygotowania danych i kryteria review.

### Typowe pułapki

Najczęstszą pułapką jest utożsamienie automatyzacji z jakością. Automatyczny test może być szybki, elegancki i całkowicie bezużyteczny, jeżeli sprawdza niewłaściwe ryzyko. Drugą pułapką jest nadmierna abstrakcja: helpery i obiekty stron powinny upraszczać lekturę, a nie tworzyć labirynt zależności. Trzecią jest brak obserwowalności — test, który tylko informuje, że „coś nie działa”, nie jest narzędziem inżynierskim, lecz alarmem bez mapy.

### Powiązania z innymi zagadnieniami

Ten temat łączy się bezpośrednio z projektowaniem przypadków testowych, zarządzaniem danymi, architekturą frameworka, CI/CD oraz diagnostyką. W zależności od kontekstu może wymagać znajomości TypeScriptu, HTTP, SQL, kontenerów, kontraktów API albo narzędzi obserwowalności. Full stack tester nie musi być ekspertem od wszystkiego naraz, ale powinien rozumieć, gdzie przebiega granica odpowiedzialności każdego poziomu systemu.

### Podsumowanie

Kluczowa myśl tej lekcji jest prosta: wartościowy test to kontrolowany eksperyment. Ma cel, warunki, działanie, obserwację i wniosek. Jeżeli którykolwiek z tych elementów jest niejasny, test będzie trudny w utrzymaniu i mało pomocny przy awarii.

### Pytania kontrolne

1. Jakie ryzyko biznesowe lub techniczne jest najważniejsze w tym zagadnieniu?
2. Czy wybrany poziom testu jest najtańszym poziomem, który daje wiarygodną informację?
3. Jakie dane testowe są potrzebne i jak zostaną posprzątane?
4. Co zobaczy osoba analizująca awarię w CI?
5. Jak ten temat łączy się z API, bazą danych, infrastrukturą albo obserwowalnością?
`,
    codeExamples: [`class PageFactory {
  private c = new Map();
  constructor(private p: Page) {}
  getLoginPage() {
    if (!this.c.has('l')) this.c.set('l', new LoginPage(this.p));
    return this.c.get('l');
  }
}`,`const user = new UserBuilder().withName('Jan').asAdmin().build();
const journey = new PurchaseJourney(page);
const orderId = await journey.completePurchase(user, 'Laptop');`], exercises: [{id:"ex-6-4-1",title:"Page Factory",description:"Zaimplementuj z lazy init i cachingiem — drugie wywołanie zwraca tę samą instancję."},{id:"ex-6-4-2",title:"Fluent API",description:"Przerób LoginPage na fluent — metody zwracają this dla łańcuchowania."},{id:"ex-6-4-3",title:"Journey Pattern",description:"Zbuduj PurchaseJourney enkapsulujący cały przepływ zakupów."},{id:"ex-6-4-4",title:"Facade Pattern",description:"Stwórz AdminFacade ukrywający złożoność 5+ operacji administracyjnych."},{id:"ex-6-4-5",title:"Strategy Pattern",description:"Zaimplementuj 3 strategie płatności i używaj ich wymiennie."},{id:"ex-6-4-6",title:"Builder Pattern",description:"Zbuduj UserBuilder i ProductBuilder do konstruowania obiektów testowych."}], quiz: [
      { id: "q6-4-1", question: "Page Factory - co daje lazy init?", options: ["Nic", "Tworzy strony dopiero przy pierwszym uzyciu", "Szybsze testy", "Wiecej stron"], correctAnswer: 1 },
      { id: "q6-4-2", question: "Fluent API - co zwracaja metody?", options: ["void", "this (do lancuchowania)", "Promise", "Page"], correctAnswer: 1 },
      { id: "q6-4-3", question: "Journey Pattern enkapsuluje:", options: ["Pojedyncza akcje", "Caly wieloetapowy przeplyw biznesowy", "Selektor", "Komponent"], correctAnswer: 1 },
      { id: "q6-4-4", question: "Facade Pattern sluzy do:", options: ["Nic", "Ukrywania zlozonosci za prostym interfejsem", "Szybszych testow", "Mniej kodu"], correctAnswer: 1 },
      { id: "q6-4-5", question: "Strategy Pattern umozliwia:", options: ["Nic", "Wymienne algorytmy bez if-owania", "Nowy framework", "Plugin"], correctAnswer: 1 },
      { id: "q6-4-6", question: "Builder Pattern - do czego?", options: ["Nic", "Konstruowanie zlozonych obiektow testowych", "Szybsze testy", "Mniej kodu"], correctAnswer: 1 },
      { id: "q6-4-7", question: "Kiedy NIE stosowac wzorcow?", options: ["Nigdy", "Gdy prosty PageObject wystarcza (YAGNI)", "Zawsze", "W unit testach"], correctAnswer: 1 },
      { id: "q6-4-8", question: "Ktory wzorzec dla cross-cutting concerns?", options: ["Strategy", "Decorator", "Repository", "Journey"], correctAnswer: 1 }
    ],
    references: [
      { title: "Refactoring.Guru - Design Patterns", url: "https://refactoring.guru/design-patterns" },
      { title: "Playwright POM Guide", url: "https://playwright.dev/docs/pom" },
      { title: "TypeScript Decorators", url: "https://www.typescriptlang.org/docs/handbook/decorators.html" }
    ], tipsAndTricks: ["💡 Page Factory gdy test używa 3+ stron — leniwe tworzenie oszczędza pamięć.","💡 Journey enkapsuluje cały biznesowy flow w jednym miejscu — łatwe do ponownego użycia.","💡 Strategy zamiast if-owania typów płatności — czysty, rozszerzalny kod (Open/Closed Principle).","💡 YAGNI: nie dodawaj wzorca 'na zapas' — dopiero gdy kod się faktycznie powtarza.","💡 Nie każdy problem potrzebuje wzorca — czasem prosty PageObject wystarczy."], commonMistakes: [
      { mistake: "Zbyt duzo wzorcow na raz", solution: "Kazdy wzorzec dodaje zlozonosc. Stosuj tylko gdy kod sie faktycznie powtarza (YAGNI)." },
      { mistake: "Brak konsekwencji w nazewnictwie", solution: "Page Factory, Fluent API, Strategy - kazdy wzorzec ma swoje konwencje. Trzymaj sie ich." },
      { mistake: "Nadmierna inzynieria w prostych testach", solution: "Prosty PageObject wystarcza w 80% przypadkow. Wzorce tylko gdy kod sie powtarza." },
      { mistake: "Journey Pattern z 20 krokami", solution: "Podziel dluga journey na mniejsze. Kazda journey = jeden biznesowy flow." }
    ],
  },
};
