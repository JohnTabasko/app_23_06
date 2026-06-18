import type { Lesson } from '../../../renderer/types';
export const lesson2_9: Lesson = {
  id: '2.9', moduleId: 2, title: 'Screenshot i Visual Testing', duration: '75 min',
  description: 'Opanuj screenshoty, visual regression testing, maskowanie dynamicznej treści',
  order: 9, difficulty: 'beginner',
  tags: ['screenshot', 'visual-testing', 'regression', 'mask', 'baseline'],
  content: {
    objective: `Po ukończeniu tej lekcji będziesz umiał:
- Robić screenshoty stron i elementów
- Konfigurować visual regression testing z toHaveScreenshot()
- Maskować dynamiczną treść (daty, reklamy)
- Zarządzać baseline i diff screenshotami`,
    theory: `# 2.9: Screenshot i Visual Testing

## page.screenshot()

\`\`\`typescript
// Full page
await page.screenshot({ path: 'full-page.png', fullPage: true });

// Viewport
await page.screenshot({ path: 'viewport.png' });

// Z opcjami
await page.screenshot({
  path: 'screen.jpg',
  type: 'jpeg',
  quality: 80,
  fullPage: true,
  clip: { x: 0, y: 0, width: 800, height: 600 },
  omitBackground: true,
  animations: 'disabled',
  caret: 'hide',
  mask: [page.locator('.dynamic-ad')],
  timeout: 10000,
});
\`\`\`

## Element screenshot

\`\`\`typescript
await page.locator('.product-card').screenshot({ path: 'card.png' });
\`\`\`

## Visual Regression Testing

\`\`\`typescript
// Pierwsze uruchomienie → tworzy baseline
// Kolejne → porównuje z baseline
await expect(page).toHaveScreenshot('homepage.png', {
  maxDiffPixels: 100,        // max różniących się pikseli
  maxDiffPixelRatio: 0.01,   // max % różniących się pikseli
  threshold: 0.2,            // próg różnicy na piksel (0-1)
  animations: 'disabled',    // wyłącz animacje
  caret: 'hide',             // ukryj kursor
  mask: [page.locator('.timestamp')],
  fullPage: true,
});
\`\`\`

## Maskowanie dynamicznej treści

\`\`\`typescript
await expect(page).toHaveScreenshot('page.png', {
  mask: [
    page.locator('.current-time'),   // dynamiczny czas
    page.locator('.ad-banner'),      // reklamy
    page.locator('.random-quote'),   // losowe cytaty
    page.locator('[data-timestamp]'), // timestampy
  ],
});
\`\`\`

## Organizacja screenshotów

\`\`\`
screenshots/
├── baseline/          # zatwierdzone wzorce
│   ├── homepage-chromium.png
│   └── homepage-firefox.png
├── actual/            # aktualne (w .gitignore)
└── diff/              # różnice (w .gitignore)
\`\`\`

## Update baseline

\`\`\`bash
# Update wszystkich baseline
npx playwright test --update-snapshots

# Update konkretnego projektu
npx playwright test --project=chromium --update-snapshots
\`\`\`

## Cross-browser visual testing

\`\`\`typescript
// Każda przeglądarka renderuje inaczej - osobne baseline!
projects: [
  { name: 'chromium', use: { browserName: 'chromium' } },
  { name: 'firefox', use: { browserName: 'firefox' } },
  { name: 'webkit', use: { browserName: 'webkit' } },
],
// Screenshoty będą miały suffix _nazwa-projektu
\`\`\`

## Screenshot na failure

\`\`\`typescript
test.afterEach(async ({ page }, testInfo) => {
  if (testInfo.status === 'failed') {
    await page.screenshot({
      path: \`screenshots/failures/\${testInfo.title}-failure.png\`,
      fullPage: true,
    });
  }
});
\`\`\`

## Flaky visuals - jak unikać

- ✅ Disable animations (\`animations: 'disabled'\`)
- ✅ Hide caret (\`caret: 'hide'\`)
- ✅ Mask dynamic content
- ✅ Wait for fonts/images to load
- ✅ Consistent environment (ten sam OS, przeglądarka)
- ✅ Use reducedMotion\`\``,
    codeExamples: [
      `test('visual regression homepage', async ({ page }) => {
  await page.goto('/');
  await page.waitForLoadState('networkidle');
  await expect(page).toHaveScreenshot('homepage.png', {
    fullPage: true,
    animations: 'disabled',
    mask: [page.locator('.timestamp')],
  });
});`,
      `test('element screenshot', async ({ page }) => {
  const card = page.locator('.product-card').first();
  await expect(card).toHaveScreenshot('product-card.png');
});`,
    ],
    exercises: [
      { id: 'ex-2.9-1', title: 'Full page screenshot', description: 'Zrób screenshot całej strony.' },
      { id: 'ex-2.9-2', title: 'Element screenshot', description: 'Zrób screenshot konkretnego elementu.' },
      { id: 'ex-2.9-3', title: 'Visual regression test', description: 'Skonfiguruj toHaveScreenshot() dla strony.' },
      { id: 'ex-2.9-4', title: 'Mask dynamic content', description: 'Zamaskuj timestampy i dynamiczne elementy.' },
      { id: 'ex-2.9-5', title: 'Screenshot on failure', description: 'Dodaj afterEach hook robiący screenshot przy failu.' },
    ],
    quiz: [
      { id: 'q2.9-1', question: 'Jaka jest różnica między page.screenshot() a locator.screenshot()?', options: ['To samo', 'page.screenshot() robi screenshot strony, locator.screenshot() tylko elementu', 'locator nie ma screenshot', 'page.screenshot() jest wolniejszy'], correctAnswer: 1 },
      { id: 'q2.9-2', question: 'Co robi fullPage option?', options: ['Nic', 'Robi screenshot całej przewijalnej strony (nie tylko viewport)', 'Zamyka stronę', 'Otwiera pełny ekran'], correctAnswer: 1 },
      { id: 'q2.9-3', question: 'Jak działa toHaveScreenshot()?', options: ['Nie działa', 'Pierwszy raz tworzy baseline, potem porównuje i pokazuje diff', 'Tylko robi screenshot', 'Usuwa screenshot'], correctAnswer: 1 },
      { id: 'q2.9-4', question: 'Co to jest baseline screenshot?', options: ['Pierwszy screenshot', 'Zatwierdzony wzorzec z którym porównywane są kolejne screenshoty', 'Ostatni screenshot', 'Błąd'], correctAnswer: 1 },
      { id: 'q2.9-5', question: 'Co robi mask option?', options: ['Nic', 'Zakrywa wskazane elementy na screenshocie (ignorowane przy porównaniu)', 'Usuwa elementy', 'Podświetla elementy'], correctAnswer: 1 },
      { id: 'q2.9-6', question: 'Kiedy użyć animations: disabled?', options: ['Nigdy', 'Zawsze przy visual regression testing - eliminuje flakiness', 'Tylko w development', 'Tylko dla GIF'], correctAnswer: 1 },
      { id: 'q2.9-7', question: 'Co to jest threshold w comparison?', options: ['Nic', 'Próg tolerancji różnicy na poziomie piksela (0-1)', 'Rozmiar pliku', 'Czas'], correctAnswer: 1 },
      { id: 'q2.9-8', question: 'Jak zaktualizować baseline?', options: ['Nie da się', '--update-snapshots', 'Usuń pliki', 'git reset'], correctAnswer: 1 },
      { id: 'q2.9-9', question: 'Co robi clip option?', options: ['Nic', 'Ogranicza screenshot do konkretnego prostokąta', 'Wycina element', 'Usuwa fragment'], correctAnswer: 1 },
      { id: 'q2.9-10', question: 'Co to jest false positive w visual testing?', options: ['Prawdziwy błąd', 'Wykryta różnica która nie jest bugiem (np. inny font na CI)', 'Brak błędu', 'Nowy feature'], correctAnswer: 1 },
    ],
    references: [
      { title: 'Screenshots API', url: 'https://playwright.dev/docs/screenshots' },
      { title: 'Visual Comparisons', url: 'https://playwright.dev/docs/test-snapshots' },
    ],
    tipsAndTricks: [
      '💡 Zawsze dodawaj animations: disabled przy visual regression testing.',
      '💡 Maskuj timestampy, reklamy i losową treść.',
      '💡 Trzymaj baseline w repo, actual i diff w .gitignore.',
      '💡 Każda przeglądarka potrzebuje osobnego baseline.',
      '💡 Screenshot na failure w afterEach to darmowa diagnostyka.',
    ],
    commonMistakes: [
      { mistake: 'Brak maskowania dynamicznej treści', solution: 'Timestampy, reklamy, karuzele - wszystko co się zmienia między uruchomieniami musi być maskowane.' },
      { mistake: 'Ten sam baseline dla różnych przeglądarek', solution: 'Chromium, Firefox i WebKit renderują inaczej. Każda potrzebuje własnego baseline.' },
    ],
  },
};
