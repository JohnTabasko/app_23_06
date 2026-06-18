import type { Lesson } from "../../../renderer/types";
export const lesson16_4: Lesson = {
  id: "16.4", moduleId: 16, title: "Playwright Component Testing", duration: "75 min",
  description: "Component Testing (CT), React/Vue/Svelte components, mount(), visual regression per component, props/state testing, mockowanie API w CT, CT vs E2E vs unit",
  order: 4, difficulty: "advanced",
  tags: ["component-testing", "CT", "React", "Vue", "Svelte", "mount", "visual-regression", "component-isolation"],
  content: {
    objective: `Po ukonczeniu tej lekcji:
- Konfigurujesz Playwright Component Testing dla React/Vue/Svelte
- Testujesz komponenty w izolacji przez mount()
- Testujesz rozne propsy, stany i warianty komponentu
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
test("UserCard - rozne propsy", async ({ mount }) => {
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

  // 1. Pusty form - sprawdz walidacje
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

Component Testing Playwrighta łączy szybkość unit testów z realizmem testów E2E. Testujesz komponenty w prawdziwej przeglądarce, z pełnym API Playwrighta. Idealne dla: design systemu, formularzy, interaktywnych komponentów. CT nie zastępuje E2E - uzupełnia piramidę testową o poziom komponentów.`,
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
      { id: "ex-16-4-3", title: "Props i stany", description: "Przetestuj komponent z roznymi propsami. Pokryj wszystkie warianty (primary, disabled, loading...)." },
      { id: "ex-16-4-4", title: "Visual regression", description: "Zrob screenshoty wszystkich wariantow komponentu. Dodaj do CI." },
      { id: "ex-16-4-5", title: "Form validation", description: "Przetestuj formularz: pusta walidacja, niepoprawne dane, poprawne submit." }
    ],
    quiz: [
      { id: "q16-4-1", question: "CT testy uruchamiaja sie w:", options: ["Node.js", "Prawdziwej przegladarce", "Dockerze", "CI"], correctAnswer: 1 },
      { id: "q16-4-2", question: "mount() sluzy do:", options: ["Nic", "Renderowania komponentu w tescie", "Konfiguracji", "Deploy"], correctAnswer: 1 },
      { id: "q16-4-3", question: "CT vs E2E - co szybsze?", options: ["E2E", "CT (~500ms vs ~5-30s E2E)", "To samo", "Unit"], correctAnswer: 1 },
      { id: "q16-4-4", question: "toHaveScreenshot w CT:", options: ["Nie dziala", "Dziala - visual regression per komponent", "Tylko E2E", "Tylko unit"], correctAnswer: 1 },
      { id: "q16-4-5", question: "Mock API w CT przez:", options: ["Nic", "page.route()", "Jest mock", "Nie da sie"], correctAnswer: 1 },
      { id: "q16-4-6", question: "Kiedy uzywac CT?", options: ["Nigdy", "Testowanie pojedynczych komponentow UI", "Zawsze", "Tylko backend"], correctAnswer: 1 }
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
