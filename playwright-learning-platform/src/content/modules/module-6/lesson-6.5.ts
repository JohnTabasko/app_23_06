import type { Lesson } from "../../../renderer/types";
export const lesson6_5: Lesson = {
  id: "6.5", moduleId: 6, title: "Dobre praktyki i antywzorce POM", duration: "90 min",
  description: "SOLID w POM, God Object, Tight Coupling, fragile selectors, refaktoryzacja, organizacja plików", order: 5, difficulty: "intermediate", tags: ["best-practices","anti-patterns","refactoring","SOLID","clean-code"],
  content: {
    objective: `Po ukończeniu tej lekcji będziesz umiał:
- Stosować zasady SOLID w Page Object Model
- Rozpoznawać i naprawiać 5 najczęstszych antywzorców (God Object, Tight Coupling, Fragile Selectors, Test Logic in POM, Over-Abstraction)
- Organizować pliki POM profesjonalnie
- Wiedzieć kiedy i jak refaktorować kod testowy`,
    theory: `# 6.5: Dobre praktyki i antywzorce POM

## SOLID w POM — dlaczego to ma znaczenie?

SOLID to 5 zasad które prowadzą do kodu łatwego w utrzymaniu i rozszerzaniu. W kontekście POM:

| Zasada | Znaczenie | W POM |
|--------|----------|-------|
| **S**ingle Responsibility | Jedna odpowiedzialność | Jedna klasa = jedna strona lub komponent |
| **O**pen/Closed | Otwarte na rozszerzenia, zamknięte na modyfikacje | Rozszerzaj przez dziedziczenie BasePage, nie modyfikuj go |
| **L**iskov Substitution | Podklasa działa wszędzie gdzie nadklasa | LoginPage extends BasePage — działa wszędzie gdzie BasePage |
| **I**nterface Segregation | Nie zmuszaj do niepotrzebnych metod | Nie dodawaj metod do BasePage których używa tylko 1 strona |
| **D**ependency Inversion | Zależ od abstrakcji, nie implementacji | Wstrzykuj Page przez konstruktor, nie twórz wewnątrz |

## Anti-pattern #1: God Object

**Problem**: Jedna klasa z 500+ liniami i 50+ metodami — "EverythingPage" która robi wszystko.
**Dlaczego to problem?** Nieczytelne, trudne w utrzymaniu, każda zmiana ryzykuje zepsucie czegoś innego, niemożliwe do zreviewowania.
**Rozwiązanie**: Podziel według odpowiedzialności — LoginPage, ProductsPage, AdminPage, CheckoutPage.

## Anti-pattern #2: Tight Coupling

**Problem**: LoginPage zwraca DashboardPage — sztywne powiązanie między klasami. Jeśli DashboardPage się zmieni, LoginPage też trzeba modyfikować.
**Dlaczego to problem?** Łamie Single Responsibility. LoginPage nie powinna wiedzieć co dzieje się po zalogowaniu.

\`\`\`typescript
// ❌ Tight Coupling — LoginPage decyduje co dalej
class LoginPage {
  async login(e, p) {
    // ...
    return new DashboardPage(this.page); // LoginPage wie o DashboardPage!
  }
}

// ✅ Loose Coupling — test decyduje co dalej
class LoginPage {
  async login(e, p): Promise<void> {
    await this.email.fill(e);
    await this.password.fill(p);
    await this.submit.click();
    // Nie zwraca nic — test decyduje co dalej
  }
}
// Test:
await loginPage.login('admin', 'pass');
const dashboard = new DashboardPage(page); // test decyduje
\`\`\`

## Anti-pattern #3: Fragile Selectors

**Problem**: Selektory oparte na klasach CSS lub strukturze DOM psują się przy każdej zmianie UI.
**Hierarchia odporności**: data-testid > getByRole > getByLabel > getByPlaceholder > getByText > CSS > XPath

\`\`\`typescript
// ❌ Fragile — zmiana CSS/HTML psuje test
page.locator('.btn-primary-large-v2');         // klasa CSS — zmieni się
page.locator('div > div:nth-child(3) > span'); // struktura — zmieni się

// ✅ Resilient — niezależne od implementacji
page.getByTestId('submit-btn');                // data-testid
page.getByRole('button', { name: /submit/i }); // ARIA role
\`\`\`

## Anti-pattern #4: Test Logic in POM

**Problem**: Asercje expect() i logika warunkowa (if/else) w Page Object.
**Dlaczego to problem?** Zaciera granicę odpowiedzialności — POM powinien dostarczać dane i akcje, testy powinny weryfikować.

\`\`\`typescript
// ❌ Asercje i logika w POM
class LoginPage {
  async loginAndVerify(e, p) {
    await this.login(e, p);
    expect(await this.page.url()).toContain('/dashboard'); // ASERCJA!
    if (await this.errorMsg.isVisible()) {                  // LOGIKA!
      throw new Error('Login failed');
    }
  }
}

// ✅ POM: akcje + gettery. Test: asercje.
class LoginPage {
  async login(e, p): Promise<void> { /* tylko akcja */ }
  async getErrorMessage(): Promise<string> { /* getter */ }
  async isErrorVisible(): Promise<boolean> { /* getter */ }
}
// Test:
await loginPage.login('admin', 'wrong');
await expect(page).toHaveURL('/dashboard'); // asercja w teście
\`\`\`

## Anti-pattern #5: Over-Abstraction

**Problem**: 4 poziomy dziedziczenia dla prostej strony logowania. BasePage → BaseFormPage → BaseAuthenticatedPage → LoginPage.
**Dlaczego to problem?** Niepotrzebna złożoność, trudno zrozumieć hierarchię, ciężko debugować.
**Rozwiązanie**: BasePage + maksymalnie 1 poziom dziedziczenia. Reszta przez kompozycję.

## Organizacja plików — profesjonalna struktura

\`\`\`
pages/
├── BasePage.ts              # Klasa bazowa ze wspólnymi metodami
├── LoginPage.ts             # Strona logowania
├── ProductsPage.ts          # Lista produktów
├── CheckoutPage.ts          # Proces zamówienia
├── AdminPage.ts             # Panel administratora
├── components/              # Reusable UI fragments
│   ├── Header.component.ts
│   ├── Footer.component.ts
│   ├── Modal.component.ts
│   ├── Table.component.ts
│   └── Pagination.component.ts
├── journeys/                # Business flow encapulation
│   ├── Purchase.journey.ts
│   └── Registration.journey.ts
└── factories/               # Page factories
    └── PageFactory.ts
\`\`\`

## Kiedy refaktorować? — konkretne sygnały

- 🔄 Ten sam selektor w 3+ miejscach → wyodrębnij do POM
- 🔄 Fragment UI na 2+ stronach → Component
- 🔄 Klasa > 300 linii → podziel na mniejsze
- 🔄 Test > 30 linii → sprawdź czy logika nie należy do POM
- 🔄 Ten sam zestaw danych w 3+ testach → factory/fixture
- 🔄 Metoda z 5+ parametrami → Builder pattern`,
    codeExamples: [`// ❌ ZŁA praktyka — wszystko inline, kruche selektory
await page.locator('#email-123').fill('test@test.pl');
await page.locator('#pass-456').fill('pass');
await page.locator('#btn-789').click();

// ✅ DOBRA praktyka — Page Object Model, odporne selektory
const login = new LoginPage(page);
await login.goto().login('test@test.pl', 'pass');`], exercises: [
      { id: "ex-6-5-1", title: "Audyt POM", description: "Przejrzyj swoje Page Objects. Czy kazdy ma pojedyncza odpowiedzialnosc? Znajdz 3 naruszenia i popraw." },
      { id: "ex-6-5-2", title: "Regula 3 powtorzen", description: "Znajdz selektory ktore powtarzaja sie 3+ razy. Przenies je do POM metody." },
      { id: "ex-6-5-3", title: "Usun asercje z POM", description: "Znajdz asercje w POM. Przenies je do testow. POM = akcje, test = asercje." },
      { id: "ex-6-5-4", title: "Zamiana XPath na data-testid", description: "Znajdz wszystkie XPath w POM. Zamien na data-testid lub role-based selectors." },
      { id: "ex-6-5-5", title: "Refaktoryzacja duzego POM", description: "Znajdz POM > 300 linii. Podziel go na komponenty wedlug zasady Single Responsibility." },
      { id: "ex-6-5-6", title: "Ustal standard nazewnictwa", description: "Stworz dokument naming conventions dla POM: metody akcji, metody query, komponenty." }
    ], quiz: [
      { id: "q6-5-1", question: "Ile powtorzen selektora = refactor do POM?", options: ["1", "3 (zasada 3)", "10", "Nigdy"], correctAnswer: 1 },
      { id: "q6-5-2", question: "Maksymalny rozmiar POM:", options: ["100 linii", "300 linii", "1000 linii", "Bez limitu"], correctAnswer: 1 },
      { id: "q6-5-3", question: "Gdzie powinny byc asercje?", options: ["W POM", "W tescie, nigdy w POM", "Wszystko jedno", "W helperze"], correctAnswer: 1 },
      { id: "q6-5-4", question: "Hierarchia selektorow (najlepszy pierwszy):", options: ["XPath > CSS > data-testid", "data-testid > role > label > text > CSS > XPath", "Wszystko jedno", "Tylko XPath"], correctAnswer: 1 },
      { id: "q6-5-5", question: "Jak refaktoryzowac POM?", options: ["Wszystko naraz", "Malymi krokami, jeden po drugim, commitujac", "Nigdy", "Tylko w weekend"], correctAnswer: 1 },
      { id: "q6-5-6", question: "Co robic gdy POM > 300 linii?", options: ["Nic", "Podzielic na mniejsze klasy/komponenty", "Usunac testy", "Dodac wiecej metod"], correctAnswer: 1 },
      { id: "q6-5-7", question: "Czy POM powinien miec logike biznesowa?", options: ["Tak, duzo", "Nie, POM = interakcje z UI, logika w testach/helperach", "Wszystko jedno", "Tylko asercje"], correctAnswer: 1 },
      { id: "q6-5-8", question: "Po co naming conventions w POM?", options: ["Dla estetyki", "Zeby kazdy tester od razu wiedzial co robi metoda", "Nie sa potrzebne", "Dla kompilatora"], correctAnswer: 1 }
    ],
    references: [
      { title: "Playwright POM Best Practices", url: "https://playwright.dev/docs/pom" },
      { title: "Martin Fowler - PageObject", url: "https://martinfowler.com/bliki/PageObject.html" },
      { title: "Playwright Selectors", url: "https://playwright.dev/docs/selectors" }
    ], tipsAndTricks: ["💡 Zasada 3: 3 powtórzenia tego samego selektora = czas na refactor do POM.","💡 POM do 300 linii — powyżej rozważ podział na mniejsze klasy lub komponenty.","💡 Asercje w testach, NIGDY w POM — separacja odpowiedzialności.","💡 data-testid > role > label > placeholder > text > CSS > XPath — w tej kolejności.","💡 Refaktoryzuj małymi krokami — jedna zmiana na raz, potem uruchom testy."], commonMistakes: [
      { mistake: "POM jako God Object", solution: "Jedna klasa obsluguje wszystko. Podziel na male, wyspecjalizowane komponenty per obszar UI." },
      { mistake: "Asercje w POM", solution: "POM powinien tylko wykonywac akcje. Asercje zawsze w tescie. To separacja odpowiedzialnosci." },
      { mistake: "Brak nazewnictwa konwencji", solution: "Kazdy tester nazywa metody inaczej. Ustal standard: getX(), clickX(), fillX(), waitForX()." },
      { mistake: "Magiczne wartosci w selektorach", solution: "Hardcodowane stringi w 20 miejscach. Jeden selektor zmienia sie = 20 poprawek. Uzywaj stalych." }
    ],
  },
};
