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
- **P3 (Low)**: cosmetic — monthly

## Rozszerzenie praktyczne

### Jak pracować z tym tematem w prawdziwym projekcie

Ta lekcja nie powinna kończyć się na znajomości składni. W praktyce temat **Zasady projektowania testów** warto traktować jako mały proces inżynierski: najpierw określasz ryzyko, potem projektujesz minimalny scenariusz, następnie dodajesz obserwowalność i dopiero na końcu optymalizujesz implementację. Dzięki temu test jest czytelny dla zespołu i łatwy do utrzymania po zmianach w aplikacji.

**Kontekst lekcji:** Testing pyramid, AAA pattern, Given-When-Then, test independence, deterministic tests, risk-based testing. Przed napisaniem kodu odpowiedz na trzy pytania:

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
    codeExamples: [`// AAA Pattern
test("should login", async ({ page }) => {
  // Arrange
  await page.goto("/login");
  // Act
  await page.getByLabel("Email").fill("admin@test.pl");
  await page.getByRole("button",{name:"Login"}).click();
  // Assert
  await expect(page).toHaveURL("/dashboard");
});`,
      "// Praktyczny szablon: Zasady projektowania testów\nimport { test, expect } from '@playwright/test';\n\ntest.describe('Zasady projektowania testów', () => {\n  test('realizuje scenariusz z czytelną diagnostyką', async ({ page }, testInfo) => {\n    await test.step('Arrange: przygotuj stan początkowy', async () => {\n      // TODO: utwórz dane testowe przez API albo fixture zamiast polegać na stanie środowiska\n      await page.goto('/');\n    });\n\n    await test.step('Act: wykonaj najważniejszą akcję użytkownika', async () => {\n      // TODO: użyj stabilnych lokatorów: getByRole(), getByTestId(), getByLabel()\n      await page.getByRole('main').waitFor();\n    });\n\n    await test.step('Assert: potwierdź efekt biznesowy', async () => {\n      await expect(page.getByRole('main')).toBeVisible();\n    });\n\n    await testInfo.attach('diagnostic-context', {\n      body: JSON.stringify({ lesson: 'Zasady projektowania testów', url: page.url() }, null, 2),\n      contentType: 'application/json',\n    });\n  });\n});",
      "// Helper do utrzymania spójnych testów dla tematu: Zasady projektowania testów\ntype CheckResult = { name: string; passed: boolean; details?: string };\n\nexport function summarizeChecks(checks: CheckResult[]) {\n  const failed = checks.filter(check => !check.passed);\n  return {\n    total: checks.length,\n    passed: checks.length - failed.length,\n    failed: failed.length,\n    message: failed.length\n      ? `Niepowodzenia: ${failed.map(f => f.name).join(', ')}`\n      : 'Wszystkie kontrole zakończone sukcesem',\n  };\n}\n\n// Użycie w teście:\n// const summary = summarizeChecks([{ name: 'widoczny nagłówek', passed: true }]);\n// expect(summary.failed).toBe(0);",
    ], exercises: [{ id: "ex-12-1-1", title: "AAA pattern", description: "Przerób istniejący test na AAA." },{ id: "ex-12-1-2", title: "Given-When-Then", description: "Zastosuj BDD nazewnictwo." },{ id: "ex-12-1-3", title: "Test independence", description: "Usuń shared state między testami." },{ id: "ex-12-1-4", title: "Deterministic", description: "Dodaj faker.seed()." },{ id: "ex-12-1-5", title: "Risk-based", description: "Przypisz priorytety P0-P3 do testów." },{ id: "ex-12-1-6", title: "Smoke suite", description: "Stwórz suite z tagami @smoke." }], quiz: [{ id: "q12-1-1", question: "Testing pyramid?", options: ["Nic", "Unit(60%)-Integration(30%)-E2E(10%)", "Nowy", "Plugin"], correctAnswer: 1 },{ id: "q12-1-2", question: "AAA?", options: ["Nic", "Arrange-Act-Assert — czytelna struktura testu", "Nowy", "Plugin"], correctAnswer: 1 },{ id: "q12-1-3", question: "Test independence?", options: ["Zależne", "Każdy test samowystarczalny — tworzy i sprząta własne dane", "Wspólne", "Plugin"], correctAnswer: 1 },{ id: "q12-1-4", question: "Smoke vs Regression?", options: ["To samo", "Smoke: 2-5min krytyczne. Regression: 20-60min pełne", "Regression szybsze", "Smoke nie istnieje"], correctAnswer: 1 },
      { id: "q12-1-extra-5", question: "Co jest najlepszym pierwszym krokiem przed automatyzacją scenariusza?", options: ["Od razu pisać selektory CSS", "Zdefiniować ryzyko, oczekiwany rezultat i dane wejściowe", "Dodać waitForTimeout", "Uruchomić test tylko lokalnie"], correctAnswer: 1, explanation: "Dobry test zaczyna się od celu i ryzyka, nie od implementacyjnych kliknięć." },
      { id: "q12-1-extra-6", question: "Jaki element najbardziej zwiększa wartość diagnostyczną w temacie: Zasady projektowania testów?", options: ["Nazwany test.step i attachment z kontekstem", "Więcej losowych timeoutów", "Ukrycie błędów w catch", "Wyłączenie trace w CI"], correctAnswer: 0, explanation: "Nazwane kroki i załączniki skracają analizę awarii w pipeline." },
    ],
    references: [{ title: "Playwright Best Practices", url: "https://playwright.dev/docs/best-practices" },{ title: "Testing Trophy", url: "https://kentcdodds.com/blog/the-testing-trophy-and-testing-classifications" }], tipsAndTricks: ["💡 AAA daje czytelność — od razu widać co jest setupem, co akcją, co weryfikacją.","💡 Test independence = parallel safe — każdy test może być uruchomiony w dowolnej kolejności.","💡 Smoke na każdym PR (< 5 min), regression nightly.","💡 Risk-based: nie testuj wszystkiego z tą samą częstotliwością.",
      "Dla tematu 'Zasady projektowania testów' zapisuj decyzje projektowe obok testu: co sprawdzamy, czego celowo nie sprawdzamy i dlaczego.",
      "Jeżeli awaria w CI wymaga lokalnego odtwarzania bez trace/logów, dodaj diagnostykę zanim dopiszesz kolejne scenariusze.",
      "Najpierw stabilny, czytelny test; dopiero potem skracanie i uogólnianie kodu.",
    ], commonMistakes: [{ mistake: "Testy zależne od siebie", solution: "Flaky i nieparallelne — test B failuje gdy test A failnie." },{ mistake: "Wszystko E2E", solution: "Ice cream cone — wolne, drogie, flaky. Piramida: więcej unit, mniej E2E." },
      { mistake: "Test opisuje implementację zamiast zachowania", solution: "Nazwij scenariusz językiem użytkownika lub kontraktu API, a szczegóły UI ukryj w helperach." },
      { mistake: "Brak informacji diagnostycznych przy awarii", solution: "Dodaj test.step, trace, screenshot, attachment albo log z kluczowymi danymi wejściowymi." },
    ],
  },
};
