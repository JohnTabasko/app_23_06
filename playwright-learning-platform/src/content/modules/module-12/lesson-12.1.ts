import type { Lesson } from "../../../renderer/types";
export const lesson12_1: Lesson = {
  id: "12.1", moduleId: 12, title: "Zasady projektowania testów", duration: "90 min",
  description: "Testing pyramid, AAA pattern, Given-When-Then, test independence, deterministic tests, risk-based testing", order: 1, difficulty: "advanced", tags: ["testing-pyramid","AAA","BDD","independence","deterministic","risk-based","smoke-regression"],
  content: {
    objective: `Po lekcji: stosujesz testing pyramid, AAA, Given-When-Then, test independence, deterministic tests, smoke vs regression.`,
    theory: `# 12.1: Zasady projektowania testów

## Testing Pyramid — dlaczego nie wszystko E2E?

Testy E2E są wolne, drogie i trudne w utrzymaniu. **Piramida testów** mówi: większość testów powinna być unit (szybkie, tanie), mniej integracyjnych, a najmniej E2E (tylko krytyczne ścieżki).
\`\`\`
     /\ E2E (5-10%) — krytyczne ścieżki użytkownika
    /--\ Integration (20-30%) — interakcje między modułami
   /----\ Unit (60-70%) — szybkie, izolowane, tanie
\`\`\`
**Anti-pattern: Ice Cream Cone** — odwrócona piramida gdzie większość to E2E. Prowadzi do wolnych, flaky, drogich testów.

## AAA Pattern (Arrange-Act-Assert)

\`\`\`typescript
test('should login successfully', async ({ page }) => {
  // Arrange — przygotowanie stanu przed testem
  await page.goto('/login');

  // Act — wykonanie testowanej akcji
  await page.getByLabel('Email').fill('admin@test.pl');
  await page.getByRole('button', { name: 'Login' }).click();

  // Assert — weryfikacja rezultatu
  await expect(page).toHaveURL('/dashboard');
});
\`\`\`

## Test independence — każdy test samowystarczalny

Testy NIGDY nie powinny polegać na sobie nawzajem. Każdy test tworzy własne dane i sprząta po sobie.

## Smoke vs Regression

| Smoke | Regression |
|-------|-----------|
| 2-5 min | 20-60+ min |
| Krytyczne ścieżki (P0) | Wszystkie testy |
| Każdy PR | Nightly / przed releasem |
| Cel: szybki feedback | Cel: pełne pokrycie |

## Risk-based testing — testuj to co najważniejsze

- **P0 (Critical)**: login, payment, checkout — każdy commit
- **P1 (High)**: search, product filtering — daily
- **P2 (Medium)**: profile edit — weekly
- **P3 (Low)**: cosmetic — monthly`,
    codeExamples: [`// AAA Pattern
test("should login", async ({ page }) => {
  // Arrange
  await page.goto("/login");
  // Act
  await page.getByLabel("Email").fill("admin@test.pl");
  await page.getByRole("button",{name:"Login"}).click();
  // Assert
  await expect(page).toHaveURL("/dashboard");
});`], exercises: [{ id: "ex-12-1-1", title: "AAA pattern", description: "Przerób istniejący test na AAA." },{ id: "ex-12-1-2", title: "Given-When-Then", description: "Zastosuj BDD nazewnictwo." },{ id: "ex-12-1-3", title: "Test independence", description: "Usuń shared state między testami." },{ id: "ex-12-1-4", title: "Deterministic", description: "Dodaj faker.seed()." },{ id: "ex-12-1-5", title: "Risk-based", description: "Przypisz priorytety P0-P3 do testów." },{ id: "ex-12-1-6", title: "Smoke suite", description: "Stwórz suite z tagami @smoke." }], quiz: [{ id: "q12-1-1", question: "Testing pyramid?", options: ["Nic", "Unit(60%)-Integration(30%)-E2E(10%)", "Nowy", "Plugin"], correctAnswer: 1 },{ id: "q12-1-2", question: "AAA?", options: ["Nic", "Arrange-Act-Assert — czytelna struktura testu", "Nowy", "Plugin"], correctAnswer: 1 },{ id: "q12-1-3", question: "Test independence?", options: ["Zależne", "Każdy test samowystarczalny — tworzy i sprząta własne dane", "Wspólne", "Plugin"], correctAnswer: 1 },{ id: "q12-1-4", question: "Smoke vs Regression?", options: ["To samo", "Smoke: 2-5min krytyczne. Regression: 20-60min pełne", "Regression szybsze", "Smoke nie istnieje"], correctAnswer: 1 }],
    references: [{ title: "Playwright Best Practices", url: "https://playwright.dev/docs/best-practices" },{ title: "Testing Trophy", url: "https://kentcdodds.com/blog/the-testing-trophy-and-testing-classifications" }], tipsAndTricks: ["💡 AAA daje czytelność — od razu widać co jest setupem, co akcją, co weryfikacją.","💡 Test independence = parallel safe — każdy test może być uruchomiony w dowolnej kolejności.","💡 Smoke na każdym PR (< 5 min), regression nightly.","💡 Risk-based: nie testuj wszystkiego z tą samą częstotliwością."], commonMistakes: [{ mistake: "Testy zależne od siebie", solution: "Flaky i nieparallelne — test B failuje gdy test A failnie." },{ mistake: "Wszystko E2E", solution: "Ice cream cone — wolne, drogie, flaky. Piramida: więcej unit, mniej E2E." }],
  },
};
