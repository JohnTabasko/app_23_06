import type { Lesson } from "../../../renderer/types";
export const lesson6_5: Lesson = {
  id: "6.5", moduleId: 6, title: "Dobre praktyki i antywzorce POM", duration: "90 min",
  description: "SOLID w POM, God Object, Tight Coupling, fragile selectors, refaktóryzacja, organizacja plików", order: 5, difficulty: "intermediate", tags: ["best-practices","anti-patterns","refactoring","SOLID","clean-code"],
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

**Problem**: Selektóry oparte na klasach CSS lub strukturze DOM psują się przy każdej zmianie UI.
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
- 🔄 Metoda z 5+ parametrami → Builder pattern

## Rozdział podręcznikowy

### Wprowadzenie

Zagadnienie **Dobre praktyki i antywzorce POM** należy rozumieć nie jako pojedynczą technikę, lecz jako fragment większego systemu jakości. W profesjonalnym projekcie tester full stack porusza się pomiędzy wymaganiami biznesowymi, kodem aplikacji, interfejsem użytkownika, API, bazą danych, środowiskiem uruchomieniowym i procesem dostarczania. Ta lekcja mieści się w obszarze **architektury kodu testowego i danych testowych**, a więc koncentruje się na utrzymywalności, separacji odpowiedzialności oraz przewidywalnym zarządzaniu danymi.

Zakres lekcji można streścić następująco: SOLID w POM, God Object, Tight Coupling, fragile selectors, refaktóryzacja, organizacja plików.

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

test('Dobre praktyki i antywzorce POM: scenariusz opisany językiem domeny', async ({ page }, testInfo) => {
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
    codeExamples: [`// ❌ ZŁA praktyka — wszystko inline, kruche selektóry
await page.locator('#email-123').fill('test@test.pl');
await page.locator('#pass-456').fill('pass');
await page.locator('#btn-789').click();

// ✅ DOBRA praktyka — Page Object Model, odporne selektóry
const login = new LoginPage(page);
await login.goto().login('test@test.pl', 'pass');`], exercises: [
      { id: "ex-6-5-1", title: "Audyt POM", description: "Przejrzyj swoje Page Objects. Czy kazdy ma pojedyncza odpowiedzialnosc? Znajdz 3 naruszenia i popraw." },
      { id: "ex-6-5-2", title: "Regula 3 powtórzen", description: "Znajdz selektóry które powtarzaja sie 3+ razy. Przenies je do POM metody." },
      { id: "ex-6-5-3", title: "Usun asercje z POM", description: "Znajdz asercje w POM. Przenies je do testow. POM = akcje, test = asercje." },
      { id: "ex-6-5-4", title: "Zamiana XPath na data-testid", description: "Znajdz wszystkie XPath w POM. Zamien na data-testid lub role-based selectors." },
      { id: "ex-6-5-5", title: "Refaktóryzacja duzego POM", description: "Znajdz POM > 300 linii. Podziel go na komponenty wedlug zasady Single Responsibility." },
      { id: "ex-6-5-6", title: "Ustal standard nazewnictwa", description: "Stworz dokument naming conventions dla POM: metody akcji, metody query, komponenty." }
    ], quiz: [
      { id: "q6-5-1", question: "Ile powtórzen selektóra = refactor do POM?", options: ["1", "3 (zasada 3)", "10", "Nigdy"], correctAnswer: 1 },
      { id: "q6-5-2", question: "Maksymalny rozmiar POM:", options: ["100 linii", "300 linii", "1000 linii", "Bez limitu"], correctAnswer: 1 },
      { id: "q6-5-3", question: "Gdzie powinny byc asercje?", options: ["W POM", "W tescie, nigdy w POM", "Wszystko jedno", "W helperze"], correctAnswer: 1 },
      { id: "q6-5-4", question: "Hierarchia selektorow (najlepszy pierwszy):", options: ["XPath > CSS > data-testid", "data-testid > role > label > text > CSS > XPath", "Wszystko jedno", "Tylko XPath"], correctAnswer: 1 },
      { id: "q6-5-5", question: "Jak refaktóryzowac POM?", options: ["Wszystko naraz", "Malymi krokami, jeden po drugim, commitujac", "Nigdy", "Tylko w weekend"], correctAnswer: 1 },
      { id: "q6-5-6", question: "Co robic gdy POM > 300 linii?", options: ["Nic", "Podzielic na mniejsze klasy/komponenty", "Usunac testy", "Dodac więcej metod"], correctAnswer: 1 },
      { id: "q6-5-7", question: "Czy POM powinien miec logike biznesowa?", options: ["Tak, duzo", "Nie, POM = interakcje z UI, logika w testach/helperach", "Wszystko jedno", "Tylko asercje"], correctAnswer: 1 },
      { id: "q6-5-8", question: "Po co naming conventions w POM?", options: ["Dla estetyki", "Zeby kazdy tester od razu wiedzial co robi metoda", "Nie sa potrzebne", "Dla kompilatora"], correctAnswer: 1 }
    ],
    references: [
      { title: "Playwright POM Best Practices", url: "https://playwright.dev/docs/pom" },
      { title: "Martin Fowler - PageObject", url: "https://martinfowler.com/bliki/PageObject.html" },
      { title: "Playwright Selectors", url: "https://playwright.dev/docs/selectors" }
    ], tipsAndTricks: ["💡 Zasada 3: 3 powtórzenia tego samego selektóra = czas na refactor do POM.","💡 POM do 300 linii — powyżej rozważ podział na mniejsze klasy lub komponenty.","💡 Asercje w testach, NIGDY w POM — separacja odpowiedzialności.","💡 data-testid > role > label > placeholder > text > CSS > XPath — w tej kolejności.","💡 Refaktóryzuj małymi krokami — jedna zmiana na raz, potem uruchom testy."], commonMistakes: [
      { mistake: "POM jako God Object", solution: "Jedna klasa obsluguje wszystko. Podziel na male, wyspecjalizowane komponenty per obszar UI." },
      { mistake: "Asercje w POM", solution: "POM powinien tylko wykonywac akcje. Asercje zawsze w tescie. To separacja odpowiedzialnosci." },
      { mistake: "Brak nazewnictwa konwencji", solution: "Kazdy tester nazywa metody inaczej. Ustal standard: getX(), clickX(), fillX(), waitForX()." },
      { mistake: "Magiczne wartosci w selektórach", solution: "Hardcodowane stringi w 20 miejscach. Jeden selektor zmienia sie = 20 poprawek. Uzywaj stalych." }
    ],
  },
};
