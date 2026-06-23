# Page Object Model — Architektura Skalowalna

POM to nie jest opcja, to konieczność w profesjonalnych projektach. Bez niego Twoje testy zamienią się w "spaghetti code", którego nikt nie odważy się dotknąć po miesiącu.

## 1. Dlaczego POM?

Wyobraź sobie, że deweloper zmienia ID pola hasła z `#password` na `#user-pass`. 
- **Bez POM**: Musisz edytować 50 plików `.spec.ts`.
- **Z POM**: Edytujesz jedną linię w klasie `LoginPage.ts`.

## 2. Anatomia profesjonalnej klasy POM

```typescript
import { Page, Locator } from '@playwright/test';

export class LoginPage {
  // 1. Definicja lokatorów (Prywatne!)
  private readonly usernameInput: Locator;
  private readonly passwordInput: Locator;
  private readonly loginButton: Locator;

  constructor(public readonly page: Page) {
    this.usernameInput = page.getByLabel('Użytkownik');
    this.passwordInput = page.getByLabel('Hasło');
    this.loginButton = page.getByRole('button', { name: 'Zaloguj' });
  }

  // 2. Metody akcji (Biznesowe nazwy)
  async navigate() {
    await this.page.goto('/login');
  }

  async login(user: string, pass: string) {
    await this.usernameInput.fill(user);
    await this.passwordInput.fill(pass);
    await this.loginButton.click();
  }
}
```

## 3. Złota zasada: Nie wystawiaj lokatorów!

Najczęstszy błąd to robienie lokatorów publicznymi (`public readonly button`). 
**Dlaczego to błąd?** Bo wtedy testy mogą robić z przyciskiem co chcą (`click`, `hover`, `dblclick`). 
**Rozwiązanie**: Ukryj lokatory i wystaw tylko metody opisujące *co* użytkownik robi (np. `submitForm`). Dzięki temu klasa POM jest jedynym miejscem, które wie o strukturze HTML.

## 4. POM + Fixtures = Duet Idealny

Połącz POM z fiksturami, aby uniknąć ciągłego pisania `new LoginPage(page)`.
```typescript
const test = base.extend<{ loginPage: LoginPage }>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
});
```

## Perspektywa Ekspercka: Czy POM wystarczy?
W ogromnych systemach (np. e-commerce) sam POM to za mało. Wtedy wprowadzamy:
- **Component Objects**: POM dla fragmentów strony (np. koszyk, menu).
- **Business Workflows**: Klasy łączące wiele stron w jeden proces biznesowy.

## Linki
- [POM in Playwright](https://playwright.dev/docs/pom)
