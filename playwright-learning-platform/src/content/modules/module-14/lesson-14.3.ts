import type { Lesson } from "../../../renderer/types";
export const lesson14_3: Lesson = {
  id: "14.3", moduleId: 14, title: "Visual Regression Testing", duration: "90 min",
  description: "toHaveScreenshot, baseline, masking, cross-browser, Percy, Storybook, responsive", order: 3, difficulty: "advanced",
  tags: ["visual-testing","screenshot","baseline","mask","Percy","cross-browser","responsive"],
  content: {
    objective: `Po lekcji: toHaveScreenshot, baseline management, masking, cross-browser, Percy, responsive visual, CI.`,
    theory: `# 14.3: Visual Regression Testing

## toHaveScreenshot() — built-in

\`\`\`typescript
test('visual regression: homepage', async ({ page }) => {
  await page.goto('/');
  await page.waitForLoadState('networkidle');

  await expect(page).toHaveScreenshot('homepage.png', {
    fullPage: true,
    maxDiffPixels: 100,
    animations: 'disabled',
    mask: [page.locator('.timestamp'), page.locator('.ad-banner')],
  });
});
\`\`\`

## Baseline management

\`\`\`bash
# Create/update baselines
npx playwright test --update-snapshots

# Update for specific project
npx playwright test --project=chromium --update-snapshots
\`\`\`

## Element-level screenshot

\`\`\`typescript
test('component visual test', async ({ page }) => {
  await page.goto('/');
  const card = page.locator('.product-card').first();
  await expect(card).toHaveScreenshot('product-card.png');
});
\`\`\`

## Masking dynamic content

\`\`\`typescript
await expect(page).toHaveScreenshot('page.png', {
  mask: [
    page.locator('.current-time'),   // dynamic timestamp
    page.locator('.ad-banner'),      // rotating ads
    page.locator('[data-timestamp]'), // any timestamp
  ],
  animations: 'disabled',
  caret: 'hide',
});
\`\`\`

## Cross-browser visual testing

\`\`\`typescript
// playwright.config.ts — separate baselines per browser
projects: [
  { name: 'chromium', use: { browserName: 'chromium' } },
  { name: 'firefox', use: { browserName: 'firefox' } },
  { name: 'webkit', use: { browserName: 'webkit' } },
],
// Screenshoty: homepage-chromium.png, homepage-firefox.png, homepage-webkit.png
\`\`\`

## Percy integration

\`\`\`typescript
import percySnapshot from '@percy/playwright';

test('visual test with Percy', async ({ page }) => {
  await page.goto('/');
  await percySnapshot(page, 'Homepage');
  await percySnapshot(page, 'Homepage - Mobile', { widths: [375] });
});
\`\`\`

## Responsive visual testing

\`\`\`typescript
const viewports = [
  { name: 'mobile', width: 375, height: 812 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'desktop', width: 1920, height: 1080 },
];

for (const vp of viewports) {
  test('visual: ' + vp.name, async ({ page }) => {
    await page.setViewportSize({ width: vp.width, height: vp.height });
    await page.goto('/');
    await expect(page).toHaveScreenshot('homepage-' + vp.name + '.png');
  });
}
\`\`\`

## Handling animations

\`\`\`typescript
// Disable animations globally
await page.addStyleTag({
  content: '*, *::before, *::after { animation: none !important; transition: none !important; }',
});

// Or wait for them to finish
await page.waitForTimeout(1000); // after animation completes

// Or use built-in option
await expect(page).toHaveScreenshot({ animations: 'disabled' });
\`\`\`

## CI integration

\`\`\`yaml
- run: npx playwright test --update-snapshots  # generate baselines
- run: npx playwright test                       # compare
- uses: actions/upload-artifact@v4
  if: failure()
  with: { name: visual-diffs, path: test-results/ }
\`\`\`

## Rozszerzenie praktyczne

### Jak pracować z tym tematem w prawdziwym projekcie

Ta lekcja nie powinna kończyć się na znajomości składni. W praktyce temat **Visual Regression Testing** warto traktować jako mały proces inżynierski: najpierw określasz ryzyko, potem projektujesz minimalny scenariusz, następnie dodajesz obserwowalność i dopiero na końcu optymalizujesz implementację. Dzięki temu test jest czytelny dla zespołu i łatwy do utrzymania po zmianach w aplikacji.

**Kontekst lekcji:** toHaveScreenshot, baseline, masking, cross-browser, Percy, Storybook, responsive. Przed napisaniem kodu odpowiedz na trzy pytania:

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
    codeExamples: [`// Visual regression
await page.goto('/');
await page.waitForLoadState('networkidle');
await expect(page).toHaveScreenshot('homepage.png', {
  fullPage: true,
  maxDiffPixels: 100,
  animations: 'disabled',
  mask: [page.locator('.timestamp')],
});`,`// Responsive visual test
const vps = [{w:375,h:812},{w:768,h:1024},{w:1920,h:1080}];
for (const v of vps) {
  await page.setViewportSize({width:v.w,height:v.h});
  await page.goto('/');
  await expect(page).toHaveScreenshot('page-'+v.w+'.png');
}`,
      "// Praktyczny szablon: Visual Regression Testing\nimport { test, expect } from '@playwright/test';\n\ntest.describe('Visual Regression Testing', () => {\n  test('realizuje scenariusz z czytelną diagnostyką', async ({ page }, testInfo) => {\n    await test.step('Arrange: przygotuj stan początkowy', async () => {\n      // TODO: utwórz dane testowe przez API albo fixture zamiast polegać na stanie środowiska\n      await page.goto('/');\n    });\n\n    await test.step('Act: wykonaj najważniejszą akcję użytkownika', async () => {\n      // TODO: użyj stabilnych lokatorów: getByRole(), getByTestId(), getByLabel()\n      await page.getByRole('main').waitFor();\n    });\n\n    await test.step('Assert: potwierdź efekt biznesowy', async () => {\n      await expect(page.getByRole('main')).toBeVisible();\n    });\n\n    await testInfo.attach('diagnostic-context', {\n      body: JSON.stringify({ lesson: 'Visual Regression Testing', url: page.url() }, null, 2),\n      contentType: 'application/json',\n    });\n  });\n});",
      "// Helper do utrzymania spójnych testów dla tematu: Visual Regression Testing\ntype CheckResult = { name: string; passed: boolean; details?: string };\n\nexport function summarizeChecks(checks: CheckResult[]) {\n  const failed = checks.filter(check => !check.passed);\n  return {\n    total: checks.length,\n    passed: checks.length - failed.length,\n    failed: failed.length,\n    message: failed.length\n      ? `Niepowodzenia: ${failed.map(f => f.name).join(', ')}`\n      : 'Wszystkie kontrole zakończone sukcesem',\n  };\n}\n\n// Użycie w teście:\n// const summary = summarizeChecks([{ name: 'widoczny nagłówek', passed: true }]);\n// expect(summary.failed).toBe(0);",
    ],
    exercises: [{id:"ex-14-3-1",title:"toHaveScreenshot",description:"Setup."},{id:"ex-14-3-2",title:"Masking",description:"Dynamic content."},{id:"ex-14-3-3",title:"Cross-browser",description:"Per browser baseline."},{id:"ex-14-3-4",title:"Percy",description:"Integrate."},{id:"ex-14-3-5",title:"Responsive",description:"Multiple viewports."},{id:"ex-14-3-6",title:"CI",description:"Diff artifacts."}],
    quiz: [{id:"q14-3-1",question:"Visual regression?",options:["Nic","Porownywanie screenshotow","Nowy","Plugin"],correctAnswer:1},{id:"q14-3-2",question:"Baseline?",options:["Nic","Zatwierdzony wzorzec","Nowy","Plugin"],correctAnswer:1},{id:"q14-3-3",question:"maxDiffPixels?",options:["Nic","Max rozniacych sie pikseli","Nowy","Plugin"],correctAnswer:1},{id:"q14-3-4",question:"Percy?",options:["Nic","Platforma visual review","Nowy","Plugin"],correctAnswer:1},{id:"q14-3-5",question:"Mask option?",options:["Nic","Ignoruj elementy przy porownaniu","Nowy","Plugin"],correctAnswer:1},
      { id: "q14-3-extra-6", question: "Co jest najlepszym pierwszym krokiem przed automatyzacją scenariusza?", options: ["Od razu pisać selektory CSS", "Zdefiniować ryzyko, oczekiwany rezultat i dane wejściowe", "Dodać waitForTimeout", "Uruchomić test tylko lokalnie"], correctAnswer: 1, explanation: "Dobry test zaczyna się od celu i ryzyka, nie od implementacyjnych kliknięć." },
    ],
    references: [{title:"Playwright Visual Comparisons",url:"https://playwright.dev/docs/test-snapshots"},{title:"Percy",url:"https://percy.io/"}],
    tipsAndTricks: ["Mask dynamic content (timestamps, ads).","Separate baselines per browser.","animations: disabled for stable screenshots.","--update-snapshots to regenerate baselines.",
      "Dla tematu 'Visual Regression Testing' zapisuj decyzje projektowe obok testu: co sprawdzamy, czego celowo nie sprawdzamy i dlaczego.",
      "Jeżeli awaria w CI wymaga lokalnego odtwarzania bez trace/logów, dodaj diagnostykę zanim dopiszesz kolejne scenariusze.",
      "Najpierw stabilny, czytelny test; dopiero potem skracanie i uogólnianie kodu.",
    ],
    commonMistakes: [{mistake:"No masking",solution:"Flaky visual tests from dynamic content."},{mistake:"Same baseline all browsers",solution:"Firefox renders differently from Chrome."},
      { mistake: "Test opisuje implementację zamiast zachowania", solution: "Nazwij scenariusz językiem użytkownika lub kontraktu API, a szczegóły UI ukryj w helperach." },
      { mistake: "Brak informacji diagnostycznych przy awarii", solution: "Dodaj test.step, trace, screenshot, attachment albo log z kluczowymi danymi wejściowymi." },
    ],
  },
};
