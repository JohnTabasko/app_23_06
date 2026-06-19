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
| Complex object construction | Builder / Factory |

## Rozszerzenie praktyczne

### Jak pracować z tym tematem w prawdziwym projekcie

Ta lekcja nie powinna kończyć się na znajomości składni. W praktyce temat **Zaawansowane wzorce POM** warto traktować jako mały proces inżynierski: najpierw określasz ryzyko, potem projektujesz minimalny scenariusz, następnie dodajesz obserwowalność i dopiero na końcu optymalizujesz implementację. Dzięki temu test jest czytelny dla zespołu i łatwy do utrzymania po zmianach w aplikacji.

**Kontekst lekcji:** Composition, Decorator, Strategy, Repository, Journey — pattern selection guide. Przed napisaniem kodu odpowiedz na trzy pytania:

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
- selektóry są stabilne i preferują role/test id zamiast CSS zależnego od layoutu,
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


## Rozdział podręcznikowy

### Wprowadzenie

Zagadnienie **Zaawansowane wzorce POM** należy rozumieć nie jako pojedynczą technikę, lecz jako fragment większego systemu jakości. W profesjonalnym projekcie tester full stack porusza się pomiędzy wymaganiami biznesowymi, kodem aplikacji, interfejsem użytkownika, API, bazą danych, środowiskiem uruchomieniowym i procesem dostarczania. Ta lekcja mieści się w obszarze **dobrych praktyk inżynierskich**, a więc koncentruje się na czytelności, standaryzacji, pracy zespołowej i trwałości rozwiązań testowych.

Zakres lekcji można streścić następująco: Composition, Decorator, Strategy, Repository, Journey — pattern selection guide.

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
}`,
      "// Praktyczny szablon: Zaawansowane wzorce POM\nimport { test, expect } from '@playwright/test';\n\ntest.describe('Zaawansowane wzorce POM', () => {\n  test('realizuje scenariusz z czytelną diagnostyką', async ({ page }, testInfo) => {\n    await test.step('Arrange: przygotuj stan początkowy', async () => {\n      // TODO: utwórz dane testowe przez API albo fixture zamiast polegać na stanie środowiska\n      await page.goto('/');\n    });\n\n    await test.step('Act: wykonaj najważniejszą akcję użytkownika', async () => {\n      // TODO: użyj stabilnych lokatorów: getByRole(), getByTestId(), getByLabel()\n      await page.getByRole('main').waitFor();\n    });\n\n    await test.step('Assert: potwierdź efekt biznesowy', async () => {\n      await expect(page.getByRole('main')).toBeVisible();\n    });\n\n    await testInfo.attach('diagnostic-context', {\n      body: JSON.stringify({ lesson: 'Zaawansowane wzorce POM', url: page.url() }, null, 2),\n      contentType: 'application/json',\n    });\n  });\n});",
      "// Helper do utrzymania spójnych testów dla tematu: Zaawansowane wzorce POM\ntype CheckResult = { name: string; passed: boolean; details?: string };\n\nexport function summarizeChecks(checks: CheckResult[]) {\n  const failed = checks.filter(check => !check.passed);\n  return {\n    total: checks.length,\n    passed: checks.length - failed.length,\n    failed: failed.length,\n    message: failed.length\n      ? `Niepowodzenia: ${failed.map(f => f.name).join(', ')}`\n      : 'Wszystkie kontrole zakończone sukcesem',\n  };\n}\n\n// Użycie w teście:\n// const summary = summarizeChecks([{ name: 'widoczny nagłówek', passed: true }]);\n// expect(summary.failed).toBe(0);",
    ], exercises: [
      { id: "ex-12-2-1", title: "Composition Pattern", description: "Przerob swoj BasePage (inheritance) na kompozycje komponentow: Header, Sidebar, Table." },
      { id: "ex-12-2-2", title: "Decorator Pattern", description: "Zaimplementuj dekorator @logAction. Dodaj logowanie do 3 kluczowych metod POM." },
      { id: "ex-12-2-3", title: "Strategy Pattern", description: "Stworz interfejs PaymentStrategy i 2 implementacje. Uzyj w tescie checkout." },
      { id: "ex-12-2-4", title: "Repository Pattern", description: "Stworz UserRepository z metoda getById i create. Uzyj w testach zamiast bezposrednich API calli." },
      { id: "ex-12-2-5", title: "Journey Pattern", description: "Zamien 3 osobne testy na jeden PurchaseJourney. Czy kod jest czytelniejszy?" },
      { id: "ex-12-2-6", title: "Pattern Selection", description: "Dla 5 sytuacji w Twoim projekcie wybierz odpowiedni wzorzec. Uzasadnij wybor." }
    ], quiz: [
      { id: "q12-2-1", question: "Composition vs Inheritance - które lepsze w POM?", options: ["Inheritance zawsze", "Composition (has-a > is-a)", "To samo", "Zadne"], correctAnswer: 1 },
      { id: "q12-2-2", question: "Decorator Pattern sluzy do:", options: ["Nic", "Dodawania funkcjonalnosci bez modyfikacji klasy", "Usuwania kodu", "Testowania"], correctAnswer: 1 },
      { id: "q12-2-3", question: "Strategy Pattern umozliwia:", options: ["Nic", "Wymienne algorytmy (np. różne metody platnosci)", "Szybsze testy", "Mniej kodu"], correctAnswer: 1 },
      { id: "q12-2-4", question: "Repository Pattern:", options: ["Nic", "Abstrakcja dostępu do danych (API, DB)", "Nowy framework", "Plugin"], correctAnswer: 1 },
      { id: "q12-2-5", question: "Journey Pattern enkapsuluje:", options: ["Pojedyncza akcje", "Wieloetapowy przeplyw biznesowy", "Selektor", "Nic"], correctAnswer: 1 },
      { id: "q12-2-6", question: "Cross-cutting concerns (logowanie, retry) obsluguje:", options: ["Strategy", "Decorator", "Repository", "Journey"], correctAnswer: 1 },
      { id: "q12-2-7", question: "Kiedy uzyc Factory Pattern?", options: ["Nigdy", "Kompleksowe tworzenie obiektow testowych", "Zawsze", "Tylko w unit testach"], correctAnswer: 1 },
      { id: "q12-2-8", question: "Ktory wzorzec dla shared functionality across pages?", options: ["Strategy", "Composition / BasePage", "Repository", "Journey"], correctAnswer: 1 }
    ],
    references: [
      { title: "Refactoring.Guru - Design Patterns", url: "https://refactoring.guru/design-patterns" },
      { title: "Playwright POM Guide", url: "https://playwright.dev/docs/pom" },
      { title: "TypeScript Decorators", url: "https://www.typescriptlang.org/docs/handbook/decorators.html" }
    ], tipsAndTricks: ["Composition > inheritance w POM.","Journey idealny dla E2E.","Repository ukrywa API.",
      "Dla tematu 'Zaawansowane wzorce POM' zapisuj decyzje projektowe obok testu: co sprawdźamy, czego celowo nie sprawdźamy i dlaczego.",
      "Jeżeli awaria w CI wymaga lokalnego odtwarzania bez trace/logów, dodaj diagnostykę zanim dopiszesz kolejne scenariusze.",
      "Najpierw stabilny, czytelny test; dopiero potem skracanie i uogólnianie kodu.",
    ], commonMistakes: [
      { mistake: "Inheritance-heavy POM", solution: "BasePage z 50 metodami. Composition daje elastycznosc. Kazdy komponent osobno." },
      { mistake: "Brak pattern selection guide", solution: "Uzywasz zawsze tego samego wzorca. Dobierz wzorzec do problemu." },
      { mistake: "God Object w Journey Pattern", solution: "Journey z 20 krokami. Podziel na mniejsze journey." },
      { mistake: "Repository tylko dla API", solution: "Repository moze abstrahowac od API, DB, plikow, mockow. To warstwa abstrakcji." }
    ],
  },
};
