import type { Lesson } from "../../../renderer/types";
export const lesson12_3: Lesson = {
  id: "12.3", moduleId: 12, title: "Jakość kodu i utrzymywalnosc", duration: "90 min",
  description: "SOLID, ESLint, Prettier, Husky, lint-staged, refactoring techniques, TypeScript strict mode, code metrics, cyclomatic complexity, extract method",
  order: 3, difficulty: "advanced",
  tags: ["SOLID", "ESLint", "Prettier", "Husky", "refactoring", "TypeScript", "code-quality", "metrics"],
  content: {
    objective: `Po ukończeniu tej lekcji:
- Stosujesz SOLID w kodzie testowym: Single Responsibility, Open/Closed, Dependency Inversion
- Konfigurujesz ESLint z pluginem Playwright i Prettier dla spojnego formatowania
- Uzywasz Husky + lint-staged do blokowania zlego kodu przed commitem
- Stosujesz techniki refaktóryzacji: Extract Method, Replace Magic Number
- Konfigurujesz TypeScript strict mode dla bezpieczenstwa typow
- Sledzisz metryki kodu: zlozonosc, dlugosc funkcji, duplikacja`,
    theory: `# 12.3: Jakość kodu i utrzymywalnosc

## Dlaczego jakość kodu testowego ma znaczenie?

Kod testowy to **tez kod produkcyjny**. Ma własne bugi, potrzebuje refaktóryzacji, jest czytany przez innych developerow. Zly kod testowy = wolne testy, false positives, trudny onboarding. Dobry kod testowy = szybka diagnoza, latwa rozbudowa, przyjemnosc pracy.

**Koszt zlego kodu testowego:**
- 40% czasu code review to komentarze o stylu, nie o logice
- Nowy czlonek zespolu 2x dluzej uczy sie projektu
- Refaktóryzacja 300 testow po zmianie jednego selektóra zajmuje tydzien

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
Podklasa moze zastepowac klase bazowa bez zmiany zachowania. W testach: komponenty można podmieniac.

### I - Interface Segregation
Male, wyspecjalizowane interfejsy zamiast jednego wielkiego. W testach: male komponenty zamiast God Object.

### D - Dependency Inversion
Zaleznosc od abstrakcji, nie od konkretow. W testach: fixture zamiast hardcodowanej bazy.
\`\`\`typescript
// ZLE: Hardcodowana zależność
class UserService { private db = new PostgreSQL(); }
// DOBRZE: Wstrzykiwanie zależności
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
- \`no-wait-for-timeout\`: Nie używaj waitForTimeout jako fixa na race condition
- \`no-force-option\`: force:true to ostatecznosc, nie domyslne rozwiazanie
- \`expect-expect\`: Kazdy test musi miec asercje
- \`no-skipped-test\`: Test.skip wymaga komentarza
- \`valid-expect\`: Asercje musza byc poprawne

## Husky + lint-staged - blokada przed commitem

**Dlaczego?** ESLint w CI to za pozno. Developer pushuje zly kod, CI failuje, musi poprawic, pushuje znow. 10 minut stracone. Husky lapie błędy przed commitem.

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

**Dlaczego?** TypeScript strict lapie błędy w czasie kompilacji zamiast w runtime. W testach to kluczowe - błąd w tescie który nie wykrywa buga to najgorszy scenariusz.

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
- Unikaj \`any\` - używaj \`unknown\` + type guards
- Uzywaj generics dla reusable helperow
- Typuj dane testowe - \`interface User { name: string; email: string }\`

## Code Metrics

Metryki które warto sledzic w kodzie testowym:

| Metryka | Cel | Dlaczego? |
|---------|-----|----------|
| Zlozonosc cyklomatyczna | < 10 | Powyzej 10 = za duzo if-ow, trudny do zrozumienia |
| Dlugosc funkcji | < 30 linii | Powyzej 30 = robi za duzo, extract method |
| Dlugosc pliku | < 300 linii | Powyzej 300 = za duzo odpowiedzialnosci, split |
| Pokrycie kodu | > 80% | Poniżej 80% = ryzyko nieprzetestowanych sciezek |
| Duplikacja | < 3% | Copy-paste to najgorszy wrog utrzymywalnosci |

## Podsumowanie

Kod testowy to inwestycja. Zainwestuj w jakość na poczatku - ESLint, Prettier, Husky, SOLID, TypeScript strict - a zwroci sie przy kazdej refaktóryzacji, kazdym onboardingu, kazdym code review. Kod testowy to tez kod - traktuj go tak samo powaznie jak produkcyjny.

## Rozdział podręcznikowy

### Wprowadzenie

Zagadnienie **Jakość kodu i utrzymywalnosc** należy rozumieć nie jako pojedynczą technikę, lecz jako fragment większego systemu jakości. W profesjonalnym projekcie tester full stack porusza się pomiędzy wymaganiami biznesowymi, kodem aplikacji, interfejsem użytkownika, API, bazą danych, środowiskiem uruchomieniowym i procesem dostarczania. Ta lekcja mieści się w obszarze **dobrych praktyk inżynierskich**, a więc koncentruje się na czytelności, standaryzacji, pracy zespołowej i trwałości rozwiązań testowych.

Zakres lekcji można streścić następująco: SOLID, ESLint, Prettier, Husky, lint-staged, refactoring techniques, TypeScript strict mode, code metrics, cyclomatic complexity, extract method.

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

test('Jakość kodu i utrzymywalnosc: scenariusz opisany językiem domeny', async ({ page }, testInfo) => {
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
      { id: "ex-12-3-1", title: "ESLint + Prettier", description: "Zainstaluj i skonfiguruj ESLint z pluginem Playwright. Uruchom na swoim projekcie. Ile błędow/warningow znalazl?" },
      { id: "ex-12-3-2", title: "Husky + lint-staged", description: "Skonfiguruj pre-commit hook: eslint --fix + prettier --write. Sprobuj skomitowac kod z błędem - czy husky blokuje?" },
      { id: "ex-12-3-3", title: "SOLID audyt", description: "Przejrzyj swoje Page Objects. Czy kazdy ma Single Responsibility? Znajdz God Object i podziel go." },
      { id: "ex-12-3-4", title: "Extract Method", description: "Znajdz test z > 30 liniami. Wydziel helpery. Czy test jest czytelniejszy?" },
      { id: "ex-12-3-5", title: "TypeScript strict", description: "Wlacz strict: true w tsconfig.json. Napraw błędy. Ile błędow TypeScript znalazl w istniejacym kodzie?" },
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
      "Refaktóryzuj malymi krokami. Extract method pojedynczo, commituj czesto.",
      "TypeScript strict od pierwszego dnia. Migracja pozniej = bol.",
      "Generics dla reusable helperow - unikaj any za wszelka cene.",
      "Metryki kodu testowego sa tak samo ważne jak produkcyjnego."
    ],
    commonMistakes: [
      { mistake: "Brak lintingu i formatowania", solution: "Kazdy formatuje inaczej. Code review pelne komentarzy o stylu. Wprowadz ESLint + Prettier." },
      { mistake: "any w TypeScript", solution: "Traci sie type safety. Uzywaj unknown + type guards, generics." },
      { mistake: "God Object w POM", solution: "Jedna klasa obsluguje wszystko. Podziel na male, wyspecjalizowane komponenty." },
      { mistake: "Refaktóryzacja \"na raz\" 50 plikow", solution: "Ryzyko błędow. Refaktóryzuj po jednym pliku, commituj, testuj." }
    ],
  },
};
