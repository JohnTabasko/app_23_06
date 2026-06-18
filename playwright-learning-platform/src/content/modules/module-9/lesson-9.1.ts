import type { Lesson } from "../../../renderer/types";
export const lesson9_1: Lesson = {
  id: "9.1", moduleId: 9, title: "Narzędzia debugowania w Playwright", duration: "120 min",
  description: "Playwright Inspector, Trace Viewer, UI Mode, page.pause(), VS Code, console/network debugging, CI artifacts", order: 1, difficulty: "intermediate", tags: ["debugging","inspector","trace","UI-mode","VS-Code","console","CI"],
  content: {
    objective: `Po ukończeniu tej lekcji będziesz umiał: uruchomić Inspector (--debug) i przechodzić test krok po kroku, analizować Trace Viewer (time-travel debugging), używać UI Mode, debugować w VS Code, zbierać artifacty w CI.`,
    theory: `# 9.1: Narzędzia debugowania w Playwright

## Dlaczego debugowanie testów jest trudniejsze niż zwykłego kodu?

Testy automatyzacyjne operują na złożonym stosie technologicznym: przeglądarka + silnik JavaScript + DOM + sieć + zdarzenia asynchroniczne. Gdy test failuje, rzadko od razu widać przyczynę. Playwright dostarcza 5 narzędzi które rozwiązują ten problem.

## 1. Playwright Inspector (--debug)

Najpotężniejsze narzędzie do interaktywnego debugowania. Uruchamiasz test z flagą --debug, a Playwright otwiera Inspector gdzie możesz przechodzić test krok po kroku (Step Over), używać Locator Pickera (kliknij element → zobacz selektor) i nagrywać akcje.

\`\`\`bash
npx playwright test --debug          # Otwiera Inspector
PWDEBUG=1 npx playwright test         # To samo przez zmienną
npx playwright test --debug --headed  # Inspector + widoczna przeglądarka
\`\`\`

## 2. Trace Viewer — time-travel debugging

Trace Viewer nagrywa pełną historię testu: każdy krok, snapshot DOM, screenshoty, requesty sieciowe, logi konsoli. To jak nagrywanie ekranu dla testu — możesz przewinąć do momentu błędu i zobaczyć dokładny stan strony.

\`\`\`typescript
// playwright.config.ts — NAJLEPSZA konfiguracja
use: {
  trace: 'retain-on-failure',  // tylko dla failed testów
  // trace: 'on' — zawsze (wolniejsze, więcej miejsca)
  // trace: 'on-first-retry' — tylko przy pierwszym retry
},
\`\`\`

\`\`\`bash
npx playwright show-trace trace.zip  # otwórz konkretny plik
\`\`\`

## 3. UI Mode (--ui)

Interaktywny explorer testów z podglądem na żywo. Oferuje: watch mode, filtrowanie testów, time travel, podgląd trace.

\`\`\`bash
npx playwright test --ui
\`\`\`

## 4. page.pause() — interaktywny breakpoint

\`\`\`typescript
test('debugowanie z page.pause()', async ({ page }) => {
  await page.goto('/login');
  await page.fill('#email', 'test@test.pl');
  await page.pause(); // test się zatrzyma — sprawdź stan ręcznie
  await page.click('button');
});
\`\`\`

## 5. VS Code debugging

Skonfiguruj .vscode/launch.json by debugować testy z breakpointami bezpośrednio z IDE.

## Console + Network

\`\`\`typescript
page.on('console', msg => console.log('BROWSER:', msg.text()));
page.on('pageerror', err => console.log('PAGE ERROR:', err.message));
page.on('requestfailed', req => console.log('NET FAIL:', req.url()));
\`\`\`

## Screenshot debugging — przed/po

\`\`\`typescript
await page.screenshot({ path: 'before.png', fullPage: true });
await page.click('button');
await page.screenshot({ path: 'after.png', fullPage: true }); // porównaj!
\`\`\`

## CI — zbieraj artifacty

\`\`\`typescript
use: { screenshot: 'only-on-failure', video: 'retain-on-failure', trace: 'retain-on-failure' },
// Upload: playwright-report/ i test-results/
\`\`\``,
    codeExamples: [`// Kompletny zestaw debugowania
test('debug example', async ({ page }) => {
  page.on('console', msg => console.log('BROWSER:', msg.text()));
  page.on('pageerror', err => console.log('PAGE ERROR:', err.message));
  await page.goto('/');
  await page.screenshot({ path: 'before.png', fullPage: true });
  console.log('URL:', page.url(), 'Title:', await page.title());
  await page.pause(); // interaktywny breakpoint
  await page.click('button');
  await page.screenshot({ path: 'after.png' });
});`,`// playwright.config.ts — optymalna konfiguracja
use: { screenshot: 'only-on-failure', video: 'retain-on-failure', trace: 'retain-on-failure' },`], exercises: [{id:"ex-9-1-1",title:"Inspector",description:"Uruchom --debug. Przejdź krok po kroku przez 5 akcji."},{id:"ex-9-1-2",title:"Trace Viewer",description:"Nagraj trace dla failed testu i przeanalizuj moment błędu."},{id:"ex-9-1-3",title:"UI Mode",description:"Uruchom --ui. Przefiltruj testy po @smoke."},{id:"ex-9-1-4",title:"page.pause()",description:"Wstaw przed krytyczną asercją — ręcznie zweryfikuj stan."},{id:"ex-9-1-5",title:"VS Code debug",description:"Skonfiguruj launch.json i debuguj z breakpointami."},{id:"ex-9-1-6",title:"Console+network",description:"Dodaj nasłuchiwanie console, pageerror, requestfailed."},{id:"ex-9-1-7",title:"CI artifacts",description:"Skonfiguruj retain-on-failure dla trace/screenshot/video."}], quiz: [
      { id: "q9-1-1", question: "Jak uruchomic Playwright Inspector?", options: ["npx playwright test", "npx playwright test --debug", "npm start", "node test.js"], correctAnswer: 1 },
      { id: "q9-1-2", question: "Trace Viewer pokazuje:", options: ["Tylko logi", "Pelna os czasu: akcje, screenshoty, requesty, logi", "Tylko bledy", "Nic"], correctAnswer: 1 },
      { id: "q9-1-3", question: "UI Mode (--ui) pozwala na:", options: ["Nic", "Przegladanie, filtrowanie i debugowanie testow w GUI", "Tylko uruchamianie", "Tylko czytanie"], correctAnswer: 1 },
      { id: "q9-1-4", question: "page.pause() dziala jak:", options: ["Nic", "Interaktywny breakpoint - zatrzymuje test", "Konczenie testu", "Pominiecie"], correctAnswer: 1 },
      { id: "q9-1-5", question: "Ktora konfiguracja trace jest optymalna?", options: ["trace: 'on'", "trace: 'retain-on-failure'", "trace: 'off'", "Bez trace"], correctAnswer: 1 },
      { id: "q9-1-6", question: "Co robic z trace/screenshot w CI?", options: ["Ignorowac", "Zbierac jako artifacts (retain-on-failure)", "Usuwac", "Tylko lokalnie"], correctAnswer: 1 },
      { id: "q9-1-7", question: "VS Code debug - co potrzebne?", options: ["Nic", "Konfiguracja launch.json + breakpointy w kodzie", "Nowe IDE", "Plugin"], correctAnswer: 1 },
      { id: "q9-1-8", question: "page.on('console') sluzy do:", options: ["Nic", "Przechwytywania console.log z przegladarki", "Szybszych testow", "Nic"], correctAnswer: 1 }
    ],
    references: [
      { title: "Playwright Debugging Guide", url: "https://playwright.dev/docs/debug" },
      { title: "Playwright Trace Viewer", url: "https://playwright.dev/docs/trace-viewer" },
      { title: "Playwright UI Mode", url: "https://playwright.dev/docs/test-ui-mode" }
    ], tipsAndTricks: ["trace:'retain-on-failure' — nie spowalnia, daje pełen obraz.","page.pause() to interaktywny breakpoint.","W CI zbieraj screenshot+video+trace."], commonMistakes: [
      { mistake: "Debugowanie przez console.log zamiast Inspectora", solution: "Inspector pokazuje stan krok po kroku. console.log wymaga zgadywania. Uzywaj Inspectora." },
      { mistake: "Ignorowanie trace w CI", solution: "Bez trace nie wiesz co sie stalo. retain-on-failure daje pelny obraz tylko przy fail." },
      { mistake: "Brak nasluchiwania bledow konsoli", solution: "page.on('pageerror') lapie bledy JS. Dodaj do globalnej konfiguracji." }
    ],
  },
};
