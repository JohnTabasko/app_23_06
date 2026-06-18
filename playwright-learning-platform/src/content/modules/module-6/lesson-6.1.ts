import type { Lesson } from '../../../renderer/types';
export const lesson6_1: Lesson = {
  id: '6.1', moduleId: 6, title: 'Page Object Model - Fundamentals', duration: '120 min',
  description: 'Poznaj wzorzec POM: enkapsulacja, organizacja lokatorów, metody akcji i asercji',
  order: 1, difficulty: 'intermediate',
  tags: ['POM','page-object','enkapsulacja','locators','actions','type-safety'],
  content: {
    objective: `Po ukończeniu tej lekcji będziesz umiał:
- Tworzyć klasy Page Object z enkapsulacją selektorów
- Organizować lokatory jako readonly properties
- Implementować metody akcji (click, fill, navigate)
- Oddzielać logikę testu od logiki strony
- Stosować fluent interface (method chaining)`,
    theory: `# 6.1: Page Object Model – Fundamentals

## Czym jest POM?

Page Object Model to wzorzec projektowy który **enkapsuluje** selektory i akcje strony w dedykowanej klasie.

\`\`\`
Test: loginPage.login('user', 'pass')
         |
         v
LoginPage (POM):
  - locators: emailInput, passwordInput, submitButton
  - actions:  goto(), login(email, pass), getErrorMessage()
         |
         v
Strona HTML: <input id="email">, <button type="submit">...
\`\`\`

## Podstawowa struktura

\`\`\`typescript
import { Page, Locator, expect } from '@playwright/test';

export class LoginPage {
  private readonly emailInput: Locator;
  private readonly passwordInput: Locator;
  private readonly submitButton: Locator;
  private readonly errorMessage: Locator;
  private readonly url = '/login';

  constructor(private page: Page) {
    this.emailInput = page.getByTestId('email-input');
    this.passwordInput = page.getByTestId('password-input');
    this.submitButton = page.getByTestId('login-submit');
    this.errorMessage = page.getByTestId('login-error');
  }

  async goto(): Promise<void> {
    await this.page.goto(this.url);
    await this.page.waitForLoadState('networkidle');
  }

  async login(email: string, password: string): Promise<void> {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }

  async getErrorMessage(): Promise<string> {
    return await this.errorMessage.textContent() || '';
  }

  async expectLoginError(expectedText: string): Promise<void> {
    await expect(this.errorMessage).toBeVisible();
    await expect(this.errorMessage).toContainText(expectedText);
  }
}
\`\`\`

## Fluent Interface (method chaining)

\`\`\`typescript
export class LoginPage {
  async goto(): Promise<LoginPage> {
    await this.page.goto('/login'); return this;
  }
  async fillEmail(email: string): Promise<LoginPage> {
    await this.emailInput.fill(email); return this;
  }
  async fillPassword(password: string): Promise<LoginPage> {
    await this.passwordInput.fill(password); return this;
  }
  async clickLogin(): Promise<DashboardPage> {
    await this.submitButton.click();
    return new DashboardPage(this.page);
  }
}
const dashboard = await loginPage.goto()
  .fillEmail('admin@test.pl')
  .fillPassword('pass')
  .clickLogin();
\`\`\`

## Zasady dobrego POM

1. **Enkapsulacja** – selektory prywatne, publiczne tylko metody
2. **Single Responsibility** – jedna strona = jedna klasa
3. **DRY** – wspólne elementy w BasePage
4. **Czytelne nazwy** – metody nazwane jak akcje użytkownika
5. **Type safety** – typy dla parametrów i zwracanych wartości

## Rozszerzenie praktyczne

### Jak pracować z tym tematem w prawdziwym projekcie

Ta lekcja nie powinna kończyć się na znajomości składni. W praktyce temat **Page Object Model - Fundamentals** warto traktować jako mały proces inżynierski: najpierw określasz ryzyko, potem projektujesz minimalny scenariusz, następnie dodajesz obserwowalność i dopiero na końcu optymalizujesz implementację. Dzięki temu test jest czytelny dla zespołu i łatwy do utrzymania po zmianach w aplikacji.

**Kontekst lekcji:** Poznaj wzorzec POM: enkapsulacja, organizacja lokatorów, metody akcji i asercji. Przed napisaniem kodu odpowiedz na trzy pytania:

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
    codeExamples: [`import { test, expect } from '@playwright/test';
class LoginPage {
  constructor(private page: Page) {}
  private email = () => this.page.getByTestId('email');
  private pass = () => this.page.getByTestId('password');
  private submit = () => this.page.getByTestId('submit');
  async goto() { await this.page.goto('/login'); }
  async login(e: string, p: string) { await this.email().fill(e); await this.pass().fill(p); await this.submit().click(); }
}
class ProductsPage {
  constructor(private page: Page) {}
  async addToCart(name: string) { await this.page.locator('.product', { hasText: name }).getByRole('button', { name: 'Add' }).click(); }
  get cartCount() { return this.page.getByTestId('cart-count'); }
}
test('dodaj produkt', async ({ page }) => {
  const login = new LoginPage(page); await login.goto();
  await login.login('test@test.pl', 'pass');
  const products = new ProductsPage(page);
  await products.addToCart('Laptop');
  await expect(products.cartCount).toHaveText('1');
});`],
    exercises: [
      { id: 'ex-6-1-1', title: 'Stwórz klasę LoginPage', description: 'Zenkapsuluj selektory i metody logowania.' },
      { id: 'ex-6-1-2', title: 'Dodaj gettery i asercje', description: 'Dodaj getErrorMessage() i expectLoginError().' },
      { id: 'ex-6-1-3', title: 'Fluent interface', description: 'Przerób metody by zwracały this.' },
      { id: 'ex-6-1-4', title: 'HomePage z nawigacją', description: 'Stwórz HomePage z metodą goto().' },
      { id: 'ex-6-1-5', title: 'Page composition', description: 'Podziel dużą stronę na mniejsze sekcje.' }
    ,
      { id: "ex-6-1-extra-6", title: "Mapa ryzyk", description: "Wypisz 5 ryzyk dla tej lekcji i przypisz do każdego konkretną asercję lub metrykę diagnostyczną." },
    ],
    quiz: [
      { id: 'q6-1-1', question: 'Co to jest Page Object Model?', options: ['Nowy typ pliku','Wzorzec enkapsulujący selektory i akcje strony w klasie','Model danych','Plugin'], correctAnswer: 1 },
      { id: 'q6-1-2', question: 'Jaka jest główna korzyść POM?', options: ['Szybkość','Utrzymywalność – zmiana selektora wymaga zmiany tylko w 1 miejscu','Mniej kodu','Więcej testów'], correctAnswer: 1 },
      { id: 'q6-1-3', question: 'Co to jest enkapsulacja w POM?', options: ['Nic','Ukrycie selektorów (private) – testy używają tylko metod publicznych','Szyfrowanie','Kompresja'], correctAnswer: 1 },
      { id: 'q6-1-4', question: 'Gdzie powinny być lokatory w POM?', options: ['W testach','Jako prywatne właściwości klasy Page Object','W configu','W pliku .env'], correctAnswer: 1 },
      { id: 'q6-1-5', question: 'Co to jest fluent interface?', options: ['Płynny interfejs','Method chaining – metody zwracają this','Nowy język','Plugin'], correctAnswer: 1 },
      { id: 'q6-1-6', question: 'Gdzie NIE powinny być asercje?', options: ['W testach','W metodach akcji POM – asercje powinny być w testach','Wszędzie','Nigdzie'], correctAnswer: 1 },
      { id: 'q6-1-7', question: 'Co to jest method chaining?', options: ['Nic','Wywoływanie kolejnych metod na tym samym obiekcie','Nowy wzorzec','Błąd'], correctAnswer: 1 },
      { id: 'q6-1-8', question: 'Kiedy podzielić dużą stronę na mniejsze klasy?', options: ['Nigdy','Gdy strona ma wiele niezależnych sekcji','Zawsze','Tylko dla mobile'], correctAnswer: 1 },
      { id: 'q6-1-9', question: 'Co to jest page composition?', options: ['Nowy wzorzec','Komponowanie strony z mniejszych obiektów-sekcji','Dziedziczenie','Import'], correctAnswer: 1 },
      { id: 'q6-1-10', question: 'Co powinno być return type dla metody nawigacji?', options: ['void','this (do chainowania) lub nowa Page Object','string','boolean'], correctAnswer: 1 }
    ],
    references: [{ title: 'Playwright POM Guide', url: 'https://playwright.dev/docs/pom' },{ title: 'Page Object Model Pattern', url: 'https://martinfowler.com/bliki/PageObject.html' }],
    tipsAndTricks: ['💡 Zawsze używaj data-testid dla selektorów – odporne na zmiany klas CSS.','💡 Lokatory jako gettery (() => page.getByTestId(...)) – lazy evaluation.','💡 Fluent interface: return this z metod setupowych.',
      "Dla tematu 'Page Object Model - Fundamentals' zapisuj decyzje projektowe obok testu: co sprawdzamy, czego celowo nie sprawdzamy i dlaczego.",
      "Jeżeli awaria w CI wymaga lokalnego odtwarzania bez trace/logów, dodaj diagnostykę zanim dopiszesz kolejne scenariusze.",
      "Najpierw stabilny, czytelny test; dopiero potem skracanie i uogólnianie kodu.",
    ],
    commonMistakes: [{ mistake: 'Asercje expect() w metodach POM', solution: 'POM powinien wystawiać dane/gettery. Asercje pisz w testach.' },{ mistake: 'Publiczne selektory', solution: 'Wszystkie lokatory powinny być private/readonly.' },
      { mistake: "Test opisuje implementację zamiast zachowania", solution: "Nazwij scenariusz językiem użytkownika lub kontraktu API, a szczegóły UI ukryj w helperach." },
      { mistake: "Brak informacji diagnostycznych przy awarii", solution: "Dodaj test.step, trace, screenshot, attachment albo log z kluczowymi danymi wejściowymi." },
    ],
  },
};
