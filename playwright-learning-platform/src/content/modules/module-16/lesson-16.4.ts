import type { Lesson } from "../../../renderer/types";
export const lesson16_4: Lesson = {
  id: "16.4", moduleId: 16, title: "Playwright Component Testing", duration: "75 min",
  description: "Component Testing (CT), React/Vue/Svelte components, mount(), visual regression per component, props/state testing, mockowanie API w CT, CT vs E2E vs unit",
  order: 4, difficulty: "advanced",
  tags: ["component-testing", "CT", "React", "Vue", "Svelte", "mount", "visual-regression", "component-isolation"],
  content: {
    objective: `Po ukończeniu tej lekcji:
- Konfigurujesz Playwright Component Testing dla React/Vue/Svelte
- Testujesz komponenty w izolacji przez mount()
- Testujesz różne propsy, stany i warianty komponentu
- Robisz screenshoty pojedynczych komponentow (visual regression)
- Mockujesz API w CT przez page.route()
- Rozumiesz kiedy CT, kiedy E2E, kiedy unit test`,
    theory: `# 16.4: Playwright Component Testing

## Czym jest Component Testing?

Component Testing (CT) Playwrighta to testowanie pojedynczych komponentow UI (React, Vue, Svelte, Solid) w izolacji - bez pełnej aplikacji, bez backendu, bez routingu. **To złoty środek między unit testami (Jest) a testami E2E.**

**Dlaczego CT zamiast Jest + Testing Library?**
- Testy uruchamiają się w **prawdziwej przeglądarce** (Chromium, Firefox, WebKit)
- Pełne API Playwright: auto-wait, screenshots, trace, network mocking
- Jeden framework dla testow komponentow i E2E
- Wizualne testy: screenshoty komponentow w izolacji
- Testy dostępności (a11y) na poziomie komponentu

## Setup Component Testing

\`\`\`bash
npm init playwright@latest -- --ct
# Wybiera: React/Vue/Svelte/Solid, Vite/Webpack
\`\`\`

\`\`\`typescript
// playwright-ct.config.ts
import { defineConfig } from "@playwright/experimental-ct-react";

export default defineConfig({
  testDir: "./src/components",
  use: { ctViteConfig: { resolve: { alias: { "@": "./src" } } } },
});
\`\`\`

## Testowanie komponentu React

\`\`\`typescript
// Button.spec.tsx
import { test, expect } from "@playwright/experimental-ct-react";
import { Button } from "./Button";

test("Button - renderuje i klika", async ({ mount }) => {
  let clicked = false;
  const component = await mount(
    <Button onClick={() => { clicked = true; }}>Kliknij</Button>
  );

  // Sprawdz tekst
  await expect(component).toContainText("Kliknij");

  // Kliknij
  await component.click();

  // Sprawdz czy handler sie wykonal
  // (potrzebujesz komunikacji z testem)
});
\`\`\`

## Testowanie z props i stanem

\`\`\`typescript
test("UserCard - różne propsy", async ({ mount }) => {
  // Test z pelnymi danymi
  const card = await mount(
    <UserCard
      name="Jan Kowalski"
      email="jan@test.pl"
      avatar="https://..."
    />
  );
  await expect(card).toContainText("Jan Kowalski");
  await expect(card).toContainText("jan@test.pl");
  await expect(card.locator("img")).toHaveAttribute("src", "https://...");

  // Test bez avatara
  const cardNoAvatar = await mount(
    <UserCard name="Anna" email="anna@test.pl" />
  );
  await expect(cardNoAvatar.locator(".avatar-placeholder")).toBeVisible();
});
\`\`\`

## Interakcje i zdarzenia

\`\`\`typescript
test("Form - walidacja i submit", async ({ mount }) => {
  const component = await mount(<LoginForm />);

  // 1. Pusty form - sprawdź walidacje
  await component.locator("button[type=submit]").click();
  await expect(component).toContainText("Email jest wymagany");
  await expect(component).toContainText("Haslo jest wymagane");

  // 2. Niepoprawny email
  await component.locator("#email").fill("nie-email");
  await component.locator("button[type=submit]").click();
  await expect(component).toContainText("Niepoprawny format email");

  // 3. Poprawne dane
  await component.locator("#email").fill("test@test.pl");
  await component.locator("#password").fill("Test123!");
  await component.locator("button[type=submit]").click();
  // Formularz powinien byc w stanie "submitted"
  await expect(component.locator(".success")).toBeVisible();
});
\`\`\`

## Testowanie wizualne komponentow

\`\`\`typescript
test("Button - visual regression", async ({ mount }) => {
  const component = await mount(<Button variant="primary">Klik</Button>);
  await expect(component).toHaveScreenshot("button-primary.png");
});

test("Button - wszystkie warianty", async ({ mount }) => {
  const variants = ["primary", "secondary", "danger", "ghost"];
  for (const variant of variants) {
    const btn = await mount(
      <Button variant={variant}>{variant}</Button>
    );
    await expect(btn).toHaveScreenshot(\`button-\${variant}.png\`);
  }
});
\`\`\`

## Mockowanie w CT

\`\`\`typescript
test("UserList - mock API", async ({ mount, page }) => {
  // Mock API call w komponencie
  await page.route("**/api/users", (route) =>
    route.fulfill({
      status: 200,
      body: JSON.stringify([
        { id: 1, name: "Jan" },
        { id: 2, name: "Anna" },
      ]),
    })
  );

  const component = await mount(<UserList />);
  await expect(component.locator("li")).toHaveCount(2);
});
\`\`\`

## CT vs E2E vs Unit - kiedy czego używać?

| Aspekt | Unit (Jest) | Component (PW CT) | E2E (PW) |
|--------|-------------|-------------------|----------|
| Środowisko | Node.js (jsdom) | Prawdziwa przeglądarka | Prawdziwa przeglądarka |
| Szybkość | < 10ms | ~500ms | ~5-30s |
| Testowana jednostka | Funkcja/klasa | Komponent UI | Cała aplikacja |
| Backend | Mock | Mock | Prawdziwy / Mock |
| Wizualne | Nie | Tak | Tak |
| Użyj gdy... | Logika biznesowa | UI komponentu | Przepływ biznesowy |

## Podsumowanie

Component Testing Playwrighta łączy szybkość unit testów z realizmem testów E2E. Testujesz komponenty w prawdziwej przeglądarce, z pełnym API Playwrighta. Idealne dla: design systemu, formularzy, interaktywnych komponentów. CT nie zastępuje E2E - uzupełnia piramidę testową o poziom komponentów.

## Rozdział podręcznikowy

### Wprowadzenie

Zagadnienie **Playwright Component Testing** należy rozumieć nie jako pojedynczą technikę, lecz jako fragment większego systemu jakości. W profesjonalnym projekcie tester full stack porusza się pomiędzy wymaganiami biznesowymi, kodem aplikacji, interfejsem użytkownika, API, bazą danych, środowiskiem uruchomieniowym i procesem dostarczania. Ta lekcja mieści się w obszarze **projektów praktycznych i tematów zaawansowanych**, a więc koncentruje się na łączeniu wiedzy w realistycznych projektach oraz obsłudze integracji zewnętrznych.

Zakres lekcji można streścić następująco: Component Testing (CT), React/Vue/Svelte components, mount(), visual regression per component, props/state testing, mockowanie API w CT, CT vs E2E vs unit.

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

test('Playwright Component Testing: scenariusz opisany językiem domeny', async ({ page }, testInfo) => {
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
      `// CT test - Button
import { test, expect } from "@playwright/experimental-ct-react";
test("Button renders", async ({ mount }) => {
  const btn = await mount(<Button>Klik</Button>);
  await expect(btn).toContainText("Klik");
});`,
      `// Visual regression per component
const btn = await mount(<Button variant="primary">Klik</Button>);
await expect(btn).toHaveScreenshot("button-primary.png");`,
      `// Mock API w CT
await page.route("**/api/users", (route) =>
  route.fulfill({ status: 200, body: JSON.stringify([{id:1,name:"Jan"}]) })
);
const cmp = await mount(<UserList />);
await expect(cmp.locator("li")).toHaveCount(1);`,
      `// CT config
import { defineConfig } from "@playwright/experimental-ct-react";
export default defineConfig({
  testDir: "./src/components",
});`
    ],
    exercises: [
      { id: "ex-16-4-1", title: "CT setup", description: "Zainicjalizuj CT: npm init playwright@latest -- --ct. Wybierz swoj framework." },
      { id: "ex-16-4-2", title: "Pierwszy test komponentu", description: "Przetestuj prosty komponent (Button/Badge). Sprawdz renderowanie i klikniecie." },
      { id: "ex-16-4-3", title: "Props i stany", description: "Przetestuj komponent z roznymi propsami. Pokryj wszystkie warianty (primary, disabłęd, loading...)." },
      { id: "ex-16-4-4", title: "Visual regression", description: "Zrob screenshoty wszystkich wariantow komponentu. Dodaj do CI." },
      { id: "ex-16-4-5", title: "Form validation", description: "Przetestuj formularz: pusta walidacja, niepoprawne dane, poprawne submit." }
    ],
    quiz: [
      { id: "q16-4-1", question: "CT testy uruchamiaja sie w:", options: ["Node.js", "Prawdziwej przegladarce", "Dockerze", "CI"], correctAnswer: 1 },
      { id: "q16-4-2", question: "mount() sluzy do:", options: ["Nic", "Renderowania komponentu w tescie", "Konfiguracji", "Deploy"], correctAnswer: 1 },
      { id: "q16-4-3", question: "CT vs E2E - co szybsze?", options: ["E2E", "CT (~500ms vs ~5-30s E2E)", "To samo", "Unit"], correctAnswer: 1 },
      { id: "q16-4-4", question: "toHaveScreenshot w CT:", options: ["Nie dziala", "Dziala - visual regression per komponent", "Tylko E2E", "Tylko unit"], correctAnswer: 1 },
      { id: "q16-4-5", question: "Mock API w CT przez:", options: ["Nic", "page.route()", "Jest mock", "Nie da sie"], correctAnswer: 1 },
      { id: "q16-4-6", question: "Kiedy używać CT?", options: ["Nigdy", "Testowanie pojedynczych komponentow UI", "Zawsze", "Tylko backend"], correctAnswer: 1 }
    ],
    references: [
      { title: "Playwright Component Testing", url: "https://playwright.dev/docs/test-components" },
      { title: "Playwright CT React", url: "https://playwright.dev/docs/test-components-js" },
      { title: "Playwright CT Vue", url: "https://playwright.dev/docs/test-components-js" }
    ],
    tipsAndTricks: [
      "CT to srodek miedzy Jest a E2E. Szybsze niz E2E, bardziej realistyczne niz Jest.",
      "toHaveScreenshot w CT to game-changer dla design systemow.",
      "Mockuj API w CT przez page.route() - tak samo jak w E2E.",
      "Jeden framework dla CT i E2E - mniej kontekstu do przelaczania.",
      "CT nie zastepuje E2E. CT testuje komponent, E2E testuje flow."
    ],
    commonMistakes: [
      { mistake: "CT zamiast E2E", solution: "CT testuje komponent w izolacji. Nie testuje integracji, routingu, backendu. Uzupelniaj CT + E2E." },
      { mistake: "Brak visual testing w CT", solution: "Design system bez screenshotow to prosba o regression. Kazdy wariant = osobny screenshot." },
      { mistake: "Mockowanie wszystkiego w CT", solution: "CT pokazuje tylko izolowany komponent. Mockuj tylko to co poza komponentem." }
    ],
  },
};
