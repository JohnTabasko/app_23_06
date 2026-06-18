import type { Lesson } from "../../../renderer/types";
export const lesson14_2: Lesson = {
  id: "14.2", moduleId: 14, title: "Accessibility Testing Complete", duration: "120 min",
  description: "WCAG 2.2, axe-core, keyboard nav, ARIA, color contrast, semantic HTML, screen readers", order: 2, difficulty: "advanced",
  tags: ["accessibility","WCAG","axe-core","ARIA","keyboard","color-contrast"],
  content: {
    objective: `Po lekcji: setup axe-core, WCAG compliance, keyboard navigation, ARIA, color contrast, screen reader testing.`,
    theory: `# 14.2: Accessibility Testing Complete

## WCAG 2.2 — POUR principles

| Principle | Meaning |
|-----------|---------|
| Perceivable | Users can perceive content
| Operable | Users can operate UI
| Understandable | Content is understandable
| Robust | Works with assistive tech |

## axe-core/playwright setup

\`\`\`typescript
import AxeBuilder from '@axe-core/playwright';

test('accessibility audit', async ({ page }) => {
  await page.goto('/');
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
    .include('#main-content')
    .analyze();

  expect(results.violations).toHaveLength(0);

  if (results.violations.length > 0) {
    console.log('Accessibility violations:', JSON.stringify(results.violations, null, 2));
  }
});
\`\`\`

## Keyboard navigation testing

\`\`\`typescript
test('keyboard navigation', async ({ page }) => {
  await page.goto('/');

  // Test Tab navigation
  await page.keyboard.press('Tab');
  await expect(page.locator(':focus')).toHaveAttribute('href', '#main-content');

  // Test skip link
  await page.keyboard.press('Enter');
  await expect(page.locator('#main-content')).toBeFocused();

  // Test focus trap in modal
  await page.getByRole('button', { name: 'Open Modal' }).click();
  await page.keyboard.press('Tab'); // first focusable in modal
  await page.keyboard.press('Tab'); // second
  await page.keyboard.press('Tab'); // should loop back to first
  await expect(page.locator('.modal button').first()).toBeFocused();
});
\`\`\`

## ARIA verification

\`\`\`typescript
test('ARIA attributes', async ({ page }) => {
  await page.goto('/');

  // Landmarks
  await expect(page.locator('[role="banner"]')).toBeAttached();
  await expect(page.locator('[role="main"]')).toBeAttached();
  await expect(page.locator('[role="contentinfo"]')).toBeAttached();

  // Heading hierarchy
  await expect(page.locator('h1')).toHaveCount(1); // Only one h1

  // Form labels
  await expect(page.getByLabel('Email')).toBeAttached();
  await expect(page.getByLabel('Password')).toBeAttached();

  // Alt text for images
  const images = page.locator('img');
  const count = await images.count();
  for (let i = 0; i < count; i++) {
    const alt = await images.nth(i).getAttribute('alt');
    expect(alt).toBeTruthy(); // All images must have alt
  }
});
\`\`\`

## Color contrast

\`\`\`typescript
test('color contrast', async ({ page }) => {
  await page.goto('/');
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2aa'])
    .options({ runOnly: { type: 'rule', values: ['color-contrast'] } })
    .analyze();
  expect(results.violations).toHaveLength(0);
});
\`\`\`

## Dynamic content accessibility

\`\`\`typescript
test('live region announcements', async ({ page }) => {
  await page.goto('/');
  // Trigger dynamic update
  await page.getByRole('button', { name: 'Submit' }).click();
  // Check aria-live region
  await expect(page.locator('[aria-live="polite"]')).toContainText('Form submitted successfully');
  // Or role='status'
  await expect(page.locator('[role="status"]')).toBeVisible();
});
\`\`\`

## Rozszerzenie praktyczne

### Jak pracować z tym tematem w prawdziwym projekcie

Ta lekcja nie powinna kończyć się na znajomości składni. W praktyce temat **Accessibility Testing Complete** warto traktować jako mały proces inżynierski: najpierw określasz ryzyko, potem projektujesz minimalny scenariusz, następnie dodajesz obserwowalność i dopiero na końcu optymalizujesz implementację. Dzięki temu test jest czytelny dla zespołu i łatwy do utrzymania po zmianach w aplikacji.

**Kontekst lekcji:** WCAG 2.2, axe-core, keyboard nav, ARIA, color contrast, semantic HTML, screen readers. Przed napisaniem kodu odpowiedz na trzy pytania:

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
    codeExamples: [`import AxeBuilder from '@axe-core/playwright';
test('a11y audit', async ({ page }) => {
  await page.goto('/');
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a','wcag2aa','wcag21aa'])
    .analyze();
  expect(results.violations).toHaveLength(0);
});`,`// Keyboard nav: Tab + focus check
await page.keyboard.press('Tab');
await expect(page.locator(':focus')).toBeVisible();
// Focus trap in modal
await page.keyboard.press('Tab');
await page.keyboard.press('Tab');
await expect(page.locator('.modal button').first()).toBeFocused();`,
      "// Praktyczny szablon: Accessibility Testing Complete\nimport { test, expect } from '@playwright/test';\n\ntest.describe('Accessibility Testing Complete', () => {\n  test('realizuje scenariusz z czytelną diagnostyką', async ({ page }, testInfo) => {\n    await test.step('Arrange: przygotuj stan początkowy', async () => {\n      // TODO: utwórz dane testowe przez API albo fixture zamiast polegać na stanie środowiska\n      await page.goto('/');\n    });\n\n    await test.step('Act: wykonaj najważniejszą akcję użytkownika', async () => {\n      // TODO: użyj stabilnych lokatorów: getByRole(), getByTestId(), getByLabel()\n      await page.getByRole('main').waitFor();\n    });\n\n    await test.step('Assert: potwierdź efekt biznesowy', async () => {\n      await expect(page.getByRole('main')).toBeVisible();\n    });\n\n    await testInfo.attach('diagnostic-context', {\n      body: JSON.stringify({ lesson: 'Accessibility Testing Complete', url: page.url() }, null, 2),\n      contentType: 'application/json',\n    });\n  });\n});",
      "// Helper do utrzymania spójnych testów dla tematu: Accessibility Testing Complete\ntype CheckResult = { name: string; passed: boolean; details?: string };\n\nexport function summarizeChecks(checks: CheckResult[]) {\n  const failed = checks.filter(check => !check.passed);\n  return {\n    total: checks.length,\n    passed: checks.length - failed.length,\n    failed: failed.length,\n    message: failed.length\n      ? `Niepowodzenia: ${failed.map(f => f.name).join(', ')}`\n      : 'Wszystkie kontrole zakończone sukcesem',\n  };\n}\n\n// Użycie w teście:\n// const summary = summarizeChecks([{ name: 'widoczny nagłówek', passed: true }]);\n// expect(summary.failed).toBe(0);",
    ],
    exercises: [{id:"ex-14-2-1",title:"axe-core",description:"Setup."},{id:"ex-14-2-2",title:"Keyboard nav",description:"Test focus."},{id:"ex-14-2-3",title:"ARIA landmarks",description:"Verify."},{id:"ex-14-2-4",title:"Color contrast",description:"Audit."},{id:"ex-14-2-5",title:"Alt text",description:"Check images."},{id:"ex-14-2-6",title:"Focus trap",description:"Modal test."},{id:"ex-14-2-7",title:"Live regions",description:"Dynamic content."}],
    quiz: [{id:"q14-2-1",question:"WCAG?",options:["Nic","Web Content Accessibility Guidelines","Nowy","Plugin"],correctAnswer:1},{id:"q14-2-2",question:"ARIA?",options:["Nic","Accessible Rich Internet Applications","Nowy","Plugin"],correctAnswer:1},{id:"q14-2-3",question:"axe-core?",options:["Nic","Automatyczne testy a11y","Nowy","Plugin"],correctAnswer:1},{id:"q14-2-4",question:"Focus trap?",options:["Nic","Tab krazy wewnatrz modala","Nowy","Plugin"],correctAnswer:1},{id:"q14-2-5",question:"Color contrast AA?",options:["Nic","4.5:1 for normal text","Nowy","Plugin"],correctAnswer:1},
      { id: "q14-2-extra-6", question: "Co jest najlepszym pierwszym krokiem przed automatyzacją scenariusza?", options: ["Od razu pisać selektory CSS", "Zdefiniować ryzyko, oczekiwany rezultat i dane wejściowe", "Dodać waitForTimeout", "Uruchomić test tylko lokalnie"], correctAnswer: 1, explanation: "Dobry test zaczyna się od celu i ryzyka, nie od implementacyjnych kliknięć." },
    ],
    references: [{title:"axe-core/playwright",url:"https://www.npmjs.com/package/@axe-core/playwright"},{title:"WCAG 2.2",url:"https://www.w3.org/TR/WCAG22/"}],
    tipsAndTricks: ["axe-core catches ~57% of a11y issues automatically.","Always combine automated + manual testing.","Keyboard-only testing finds most critical issues.",
      "Dla tematu 'Accessibility Testing Complete' zapisuj decyzje projektowe obok testu: co sprawdzamy, czego celowo nie sprawdzamy i dlaczego.",
      "Jeżeli awaria w CI wymaga lokalnego odtwarzania bez trace/logów, dodaj diagnostykę zanim dopiszesz kolejne scenariusze.",
      "Najpierw stabilny, czytelny test; dopiero potem skracanie i uogólnianie kodu.",
    ],
    commonMistakes: [{mistake:"Axe only",solution:"Catches 57% -- combine with manual."},{mistake:"No focus management",solution:"Keyboard users stuck."},
      { mistake: "Test opisuje implementację zamiast zachowania", solution: "Nazwij scenariusz językiem użytkownika lub kontraktu API, a szczegóły UI ukryj w helperach." },
      { mistake: "Brak informacji diagnostycznych przy awarii", solution: "Dodaj test.step, trace, screenshot, attachment albo log z kluczowymi danymi wejściowymi." },
    ],
  },
};
