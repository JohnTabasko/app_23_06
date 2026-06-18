import type { Lesson } from "../../../renderer/types";
export const lesson12_3: Lesson = {
  id: "12.3", moduleId: 12, title: "Jakosc kodu i utrzymywalnosc", duration: "90 min",
  description: "SOLID, ESLint, Prettier, Husky, lint-staged, refactoring techniques, TypeScript strict mode, code metrics, cyclomatic complexity, extract method",
  order: 3, difficulty: "advanced",
  tags: ["SOLID", "ESLint", "Prettier", "Husky", "refactoring", "TypeScript", "code-quality", "metrics"],
  content: {
    objective: `Po ukonczeniu tej lekcji:
- Stosujesz SOLID w kodzie testowym: Single Responsibility, Open/Closed, Dependency Inversion
- Konfigurujesz ESLint z pluginem Playwright i Prettier dla spojnego formatowania
- Uzywasz Husky + lint-staged do blokowania zlego kodu przed commitem
- Stosujesz techniki refaktoryzacji: Extract Method, Replace Magic Number
- Konfigurujesz TypeScript strict mode dla bezpieczenstwa typow
- Sledzisz metryki kodu: zlozonosc, dlugosc funkcji, duplikacja`,
    theory: `# 12.3: Jakosc kodu i utrzymywalnosc

## Dlaczego jakosc kodu testowego ma znaczenie?

Kod testowy to **tez kod produkcyjny**. Ma wlasne bugi, potrzebuje refaktoryzacji, jest czytany przez innych developerow. Zly kod testowy = wolne testy, false positives, trudny onboarding. Dobry kod testowy = szybka diagnoza, latwa rozbudowa, przyjemnosc pracy.

**Koszt zlego kodu testowego:**
- 40% czasu code review to komentarze o stylu, nie o logice
- Nowy czlonek zespolu 2x dluzej uczy sie projektu
- Refaktoryzacja 300 testow po zmianie jednego selektora zajmuje tydzien

## SOLID Principles w testach

SOLID to 5 zasad projektowania obiektowego. Stosowane w kodzie testowym daja utrzymywalna, elastyczna strukture.

### S - Single Responsibility (Pojedyncza Odpowiedzialnosc)
Kazdy POM/page object odpowiada za JEDEN obszar. Kazdy test testuje JEDNA rzecz.
\`\`\`typescript
// ZLE: God Object - za duzo odpowiedzialnosci
class AppPage {
  async login() {}      // auth
  async search() {}     // search
  async checkout() {}   // payment
  async adminPanel() {} // admin
}

// DOBRZE: Kazda klasa = jeden obszar
class LoginPage { /* tylko logowanie */ }
class SearchPage { /* tylko wyszukiwanie */ }
class CheckoutPage { /* tylko platnosci */ }
\`\`\`

### O - Open/Closed (Otwarte/Zamkniete)
Otwarte na rozszerzenia, zamkniete na modyfikacje. Dodajesz nowa funkcje przez nowa klase, nie modyfikujesz istniejacej.
\`\`\`typescript
// Bazowy selektor - zamkniety na modyfikacje
abstract class BasePage {
  protected abstract path: string;
  async navigate() { await this.page.goto(this.path); }
}
// Rozszerzenie - otwarte
class NewFeaturePage extends BasePage {
  protected path = "/new-feature";
}
\`\`\`

### L - Liskov Substitution
Podklasa moze zastepowac klase bazowa bez zmiany zachowania. W testach: komponenty mozna podmieniac.

### I - Interface Segregation
Male, wyspecjalizowane interfejsy zamiast jednego wielkiego. W testach: male komponenty zamiast God Object.

### D - Dependency Inversion
Zaleznosc od abstrakcji, nie od konkretow. W testach: fixture zamiast hardcodowanej bazy.
\`\`\`typescript
// ZLE: Hardcodowana zaleznosc
class UserService { private db = new PostgreSQL(); }
// DOBRZE: Wstrzykiwanie zaleznosci
class UserService { constructor(private db: Database) {} }
\`\`\`

## ESLint + Prettier - automatyczne formatowanie

**Dlaczego?** Spojny styl kodu to nie estetyka. To szybkosc czytania. Kazdy widzi to samo formatowanie, zero dyskusji o spacjach.

\`\`\`bash
npm i -D eslint prettier eslint-plugin-playwright @typescript-eslint/parser
\`\`\`

### Konfiguracja ESLint dla Playwright:
\`\`\`javascript
// .eslintrc.js
module.exports = {
  parser: "@typescript-eslint/parser",
  plugins: ["@typescript-eslint", "playwright"],
  extends: [
    "eslint:recommended",
    "plugin:@typescript-eslint/recommended",
    "plugin:playwright/recommended",
  ],
  rules: {
    "playwright/no-wait-for-timeout": "warn",
    "playwright/no-force-option": "warn",
    "playwright/expect-expect": "error",
    "playwright/no-skipped-test": "warn",
    "playwright/valid-expect": "error",
  },
};
\`\`\`

Reguly specyficzne dla Playwright:
- \`no-wait-for-timeout\`: Nie uzywaj waitForTimeout jako fixa na race condition
- \`no-force-option\`: force:true to ostatecznosc, nie domyslne rozwiazanie
- \`expect-expect\`: Kazdy test musi miec asercje
- \`no-skipped-test\`: Test.skip wymaga komentarza
- \`valid-expect\`: Asercje musza byc poprawne

## Husky + lint-staged - blokada przed commitem

**Dlaczego?** ESLint w CI to za pozno. Developer pushuje zly kod, CI failuje, musi poprawic, pushuje znow. 10 minut stracone. Husky lapie bledy przed commitem.

\`\`\`bash
npm i -D husky lint-staged
npx husky init
\`\`\`

\`\`\`javascript
// .lintstagedrc.js
module.exports = {
  "*.ts": ["eslint --fix", "prettier --write"],
  "*.tsx": ["eslint --fix", "prettier --write"],
};
\`\`\`

## Refactoring Techniques

### Extract Method - duza funkcja -> male
\`\`\`typescript
// PRZED: 50 linii w jednym tescie
test("rejestracja", async ({ page }) => {
  await page.fill("#name", "Jan");
  await page.fill("#email", "jan@test.pl");
  await page.fill("#password", "Test123!");
  // ... 40 linii asercji
});

// PO: Extract method
async function fillRegistrationForm(page: Page, user: User) {
  await page.fill("#name", user.name);
  await page.fill("#email", user.email);
  await page.fill("#password", user.password);
}
test("rejestracja", async ({ page }) => {
  await fillRegistrationForm(page, { name: "Jan", email: "jan@test.pl", password: "Test123!" });
});
\`\`\`

### Replace Magic Number - liczba -> nazwana stala
\`\`\`typescript
// ZLE: Co to 30? 5000?
await page.waitForTimeout(30);
expect(responseTime).toBeLessThan(5000);

// DOBRZE: Nazwane stale
const ANIMATION_DELAY = 30;
const MAX_PAGE_LOAD_MS = 5000;
await page.waitForTimeout(ANIMATION_DELAY);
expect(responseTime).toBeLessThan(MAX_PAGE_LOAD_MS);
\`\`\`

## TypeScript Strict Mode

**Dlaczego?** TypeScript strict lapie bledy w czasie kompilacji zamiast w runtime. W testach to kluczowe - blad w tescie ktory nie wykrywa buga to najgorszy scenariusz.

\`\`\`json
// tsconfig.json
{
  "compilerOptions": {
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true
  }
}
\`\`\`

**Zasady:**
- Unikaj \`any\` - uzywaj \`unknown\` + type guards
- Uzywaj generics dla reusable helperow
- Typuj dane testowe - \`interface User { name: string; email: string }\`

## Code Metrics

Metryki ktore warto sledzic w kodzie testowym:

| Metryka | Cel | Dlaczego? |
|---------|-----|----------|
| Zlozonosc cyklomatyczna | < 10 | Powyzej 10 = za duzo if-ow, trudny do zrozumienia |
| Dlugosc funkcji | < 30 linii | Powyzej 30 = robi za duzo, extract method |
| Dlugosc pliku | < 300 linii | Powyzej 300 = za duzo odpowiedzialnosci, split |
| Pokrycie kodu | > 80% | Poniżej 80% = ryzyko nieprzetestowanych sciezek |
| Duplikacja | < 3% | Copy-paste to najgorszy wrog utrzymywalnosci |

## Podsumowanie

Kod testowy to inwestycja. Zainwestuj w jakosc na poczatku - ESLint, Prettier, Husky, SOLID, TypeScript strict - a zwroci sie przy kazdej refaktoryzacji, kazdym onboardingu, kazdym code review. Kod testowy to tez kod - traktuj go tak samo powaznie jak produkcyjny.`,
    codeExamples: [
      `// SOLID: Single Responsibility
class LoginPage { /* tylko logowanie */ }
class CheckoutPage { /* tylko platnosci */ }
class AdminPage { /* tylko admin */ }`,
      `// ESLint config dla Playwright
module.exports = {
  plugins: ["playwright"],
  rules: {
    "playwright/no-wait-for-timeout": "warn",
    "playwright/expect-expect": "error",
    "playwright/valid-expect": "error",
  },
};`,
      `// Extract Method refactoring
// PRZED: 50 linii
test("rejestracja", async ({ page }) => {
  await page.fill("#name", "Jan");
  await page.fill("#email", "jan@test.pl");
  // ...
});

// PO: extract method
async function fillForm(page: Page, user: User) {
  await page.fill("#name", user.name);
  await page.fill("#email", user.email);
}`,
      `// Replace Magic Number
const MAX_LOAD_TIME_MS = 5000;
expect(responseTime).toBeLessThan(MAX_LOAD_TIME_MS);
// zamiast: expect(responseTime).toBeLessThan(5000);`
    ],
    exercises: [
      { id: "ex-12-3-1", title: "ESLint + Prettier", description: "Zainstaluj i skonfiguruj ESLint z pluginem Playwright. Uruchom na swoim projekcie. Ile bledow/warningow znalazl?" },
      { id: "ex-12-3-2", title: "Husky + lint-staged", description: "Skonfiguruj pre-commit hook: eslint --fix + prettier --write. Sprobuj skomitowac kod z bledem - czy husky blokuje?" },
      { id: "ex-12-3-3", title: "SOLID audyt", description: "Przejrzyj swoje Page Objects. Czy kazdy ma Single Responsibility? Znajdz God Object i podziel go." },
      { id: "ex-12-3-4", title: "Extract Method", description: "Znajdz test z > 30 liniami. Wydziel helpery. Czy test jest czytelniejszy?" },
      { id: "ex-12-3-5", title: "TypeScript strict", description: "Wlacz strict: true w tsconfig.json. Napraw bledy. Ile bledow TypeScript znalazl w istniejacym kodzie?" },
      { id: "ex-12-3-6", title: "Code metrics", description: "Uruchom eslint-plugin-complexity. Sprawdz zlozonosc cyklomatyczna. Ktory plik ma najwyzsza? Zrefaktoruj go." }
    ],
    quiz: [
      { id: "q12-3-1", question: "Co oznacza SOLID?", options: ["Nic", "5 zasad projektowania", "Framework", "Narzedzie"], correctAnswer: 1 },
      { id: "q12-3-2", question: "Single Responsibility oznacza:", options: ["Wszystko w jednej klasie", "Kazda klasa = jeden obszar", "Duplikacja", "Brak zasad"], correctAnswer: 1 },
      { id: "q12-3-3", question: "ESLint sluzy do:", options: ["Testowania", "Lintowania kodu", "Budowania", "Debugowania"], correctAnswer: 1 },
      { id: "q12-3-4", question: "Husky sluzy do:", options: ["Testowania", "Git hooks", "CI/CD", "API"], correctAnswer: 1 },
      { id: "q12-3-5", question: "Extract Method to:", options: ["Dodanie kodu", "Wydzielenie kodu do funkcji", "Usuniecie kodu", "Kopiowanie"], correctAnswer: 1 },
      { id: "q12-3-6", question: "Dlaczego unikac any w TypeScript?", options: ["Jest wolne", "Traci type safety", "Nie kompiluje", "Za duze"], correctAnswer: 1 },
      { id: "q12-3-7", question: "Maksymalna dlugosc funkcji:", options: ["100 linii", "30 linii", "Bez ograniczen", "500 linii"], correctAnswer: 1 },
      { id: "q12-3-8", question: "Co daje strict:true w TypeScript?", options: ["Nic", "Pelne bezpieczenstwo typow", "Szybsza kompilacje", "Mniej kodu"], correctAnswer: 1 }
    ],
    references: [
      { title: "ESLint Plugin Playwright", url: "https://github.com/playwright-community/eslint-plugin-playwright" },
      { title: "Prettier", url: "https://prettier.io/" },
      { title: "Husky", url: "https://typicode.github.io/husky/" },
      { title: "SOLID Principles", url: "https://en.wikipedia.org/wiki/SOLID" },
      { title: "TypeScript Strict", url: "https://www.typescriptlang.org/tsconfig#strict" }
    ],
    tipsAndTricks: [
      "ESLint + Prettier = spojnosc. Zero dyskusji o formatowaniu na code review.",
      "Husky blokuje zly kod przed commitem - nie marnowac czasu CI na styl.",
      "Refaktoryzuj malymi krokami. Extract method pojedynczo, commituj czesto.",
      "TypeScript strict od pierwszego dnia. Migracja pozniej = bol.",
      "Generics dla reusable helperow - unikaj any za wszelka cene.",
      "Metryki kodu testowego sa tak samo wazne jak produkcyjnego."
    ],
    commonMistakes: [
      { mistake: "Brak lintingu i formatowania", solution: "Kazdy formatuje inaczej. Code review pelne komentarzy o stylu. Wprowadz ESLint + Prettier." },
      { mistake: "any w TypeScript", solution: "Traci sie type safety. Uzywaj unknown + type guards, generics." },
      { mistake: "God Object w POM", solution: "Jedna klasa obsluguje wszystko. Podziel na male, wyspecjalizowane komponenty." },
      { mistake: "Refaktoryzacja \"na raz\" 50 plikow", solution: "Ryzyko bledow. Refaktoryzuj po jednym pliku, commituj, testuj." }
    ],
  },
};
