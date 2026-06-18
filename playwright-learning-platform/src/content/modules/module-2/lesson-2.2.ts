import type { Lesson } from '../../../renderer/types';

export const lesson2_2: Lesson = {
  id: '2.2', moduleId: 2, title: 'Nawigacja - Complete Guide', duration: '75 min',
  description: 'Opanuj page.goto(), waitUntil strategie, nawigację SPA i obsługę błędów',
  order: 2, difficulty: 'beginner',
  tags: ['nawigacja', 'goto', 'waitUntil', 'SPA', 'url', 'error-handling'],
  content: {
    objective: `Po ukończeniu tej lekcji będziesz umiał:
- Używać page.goto() z wszystkimi opcjami waitUntil
- Obsługiwać różne metody nawigacji (reload, goBack, goForward)
- Nawigować w SPA (client-side routing)
- Obsługiwać błędy nawigacji (timeout, SSL, 404)
- Optymalizować nawigację przez blokowanie zasobów`,
    theory: `# 2.2: Nawigacja

## page.goto() - pełna składnia

\`\`\`typescript
const response = await page.goto(url, {
  waitUntil: 'load',        // 'load' | 'domcontentloaded' | 'networkidle' | 'commit'
  timeout: 30000,           // max czas nawigacji
  referer: 'https://google.com',
});
\`\`\`

## waitUntil - 4 strategie

| Opcja | Czeka na | Kiedy użyć |
|-------|----------|------------|
| **load** | window.onload (wszystkie zasoby) | Tradycyjne strony |
| **domcontentloaded** | DOM gotowy, zasoby mogą się ładować | Szybkie testy struktury |
| **networkidle** | Brak requestów przez 500ms | SPA, dynamic content |
| **commit** | Odebrano odpowiedź sieciową | Najszybsza opcja |

\`\`\`typescript
// SPA - potrzebuje networkidle
await page.goto('https://react-app.com', { waitUntil: 'networkidle' });

// Szybki test - tylko DOM
await page.goto('https://example.com', { waitUntil: 'domcontentloaded' });
\`\`\`

## Metody nawigacji

\`\`\`typescript
await page.goto('/dashboard');          // podstawowa
await page.reload();                     // F5 / Ctrl+R
await page.goBack();                     // przycisk Wstecz
await page.goForward();                  // przycisk Dalej
await page.goto('/login', {              // POST nawigacja
  method: 'POST',
  postData: 'user=admin&pass=secret',
  headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
});
\`\`\`

## SPA nawigacja (React Router, Vue Router)

\`\`\`typescript
// SPA - kliknięcie linku nie przeładowuje strony
await page.click('a[href="/products"]');
// Czekaj na zmianę URL zamiast page.goto()
await page.waitForURL('**/products');
// Lub czekaj na konkretny element nowej "strony"
await expect(page.locator('.product-list')).toBeVisible();
\`\`\`

## baseURL - uproszczenie nawigacji

\`\`\`typescript
// playwright.config.ts
use: { baseURL: 'https://myapp.com' },

// W testach - tylko ścieżka!
await page.goto('/login');    // → https://myapp.com/login
await page.goto('/products'); // → https://myapp.com/products
\`\`\`

## Obsługa błędów nawigacji

\`\`\`typescript
// Timeout - strona ładuje się za długo
try {
  await page.goto('https://slow-site.com', { timeout: 5000 });
} catch (err) {
  console.log('Timeout - strona nie załadowała się w 5s');
}

// SSL errors
const context = await browser.newContext({ ignoreHTTPSErrors: true });

// Sprawdź status po nawigacji
const response = await page.goto('/page');
console.log('Status:', response?.status()); // 200, 404, 500...
\`\`\`

## Performance - blokowanie zasobów

\`\`\`typescript
// Zablokuj niepotrzebne zasoby dla szybszej nawigacji
await page.route('**/*.{png,jpg,jpeg,gif,css,font}', route => route.abort());

// Tylko dla konkretnych domen
await page.route('**/google-analytics.com/**', route => route.abort());
await page.route('**/googletagmanager.com/**', route => route.abort());
\`\`\`

## Retry strategy

\`\`\`typescript
async function navigateWithRetry(page: Page, url: string, retries = 3) {
  for (let i = 0; i < retries; i++) {
    try {
      await page.goto(url, { timeout: 30000 });
      return;
    } catch (err) {
      if (i === retries - 1) throw err;
      console.log(\`Retry \${i + 1}...\`);
    }
  }
}
\`\`\``,
    codeExamples: [
      `import { test, expect } from '@playwright/test';
test('nawigacja SPA z networkidle', async ({ page }) => {
  await page.goto('https://demo.playwright.dev/todomvc', { waitUntil: 'networkidle' });
  await expect(page.locator('.new-todo')).toBeVisible();
  // SPA - kliknięcie filtra
  await page.click('text=Active');
  await page.waitForURL('**/#/active');
  await expect(page.locator('.todo-list li')).toHaveCount(0);
});`,
      `// Nawigacja z retry i obsługą błędów
test('odporna nawigacja', async ({ page }) => {
  const response = await page.goto('/dashboard', { waitUntil: 'domcontentloaded' });
  expect(response?.status()).toBe(200);
  await page.goBack();
  await expect(page).toHaveURL('/');
});`,
    ],
    exercises: [
      { id: 'ex-2.2-1', title: 'Porównaj 4 strategie waitUntil', description: 'Zmierz czasy nawigacji dla load, domcontentloaded, networkidle i commit.' },
      { id: 'ex-2.2-2', title: 'Nawigacja z POST data', description: 'Użyj page.goto() z method: POST i zweryfikuj przekierowanie.' },
      { id: 'ex-2.2-3', title: 'Retry dla failed navigation', description: 'Zaimplementuj funkcję navigateWithRetry.' },
      { id: 'ex-2.2-4', title: 'SPA routing test', description: 'Przetestuj nawigację w SPA przez kliknięcia i waitForURL.' },
      { id: 'ex-2.2-5', title: 'Blokowanie zasobów dla szybszych testów', description: 'Zablokuj obrazy i CSS, zmierz różnicę w czasie nawigacji.' },
    ],
    quiz: [
      { id: 'q2.2-1', question: 'Jaka jest różnica między load a networkidle?', options: ['To samo', 'load czeka na window.onload, networkidle czeka na brak requestów przez 500ms', 'load jest szybsze', 'networkidle nie działa'], correctAnswer: 1 },
      { id: 'q2.2-2', question: 'Co zwraca page.goto()?', options: ['Nic', 'Response object (lub null)', 'String', 'Boolean'], correctAnswer: 1 },
      { id: 'q2.2-3', question: 'Co to jest commit w waitUntil?', options: ['Git commit', 'Otrzymano odpowiedź sieciową - najszybsza opcja', 'Pełne załadowanie', 'Błąd'], correctAnswer: 1 },
      { id: 'q2.2-4', question: 'Jak nawigować z POST data?', options: ['Nie da się', 'page.goto(url, { method: "POST", postData })', 'Tylko przez formularz', 'Przez AJAX'], correctAnswer: 1 },
      { id: 'q2.2-5', question: 'Kiedy użyć networkidle dla SPA?', options: ['Nigdy', 'Gdy treść ładuje się dynamicznie przez AJAX po załadowaniu strony', 'Zawsze', 'Tylko dla SSR'], correctAnswer: 1 },
      { id: 'q2.2-6', question: 'Co robi page.reload()?', options: ['Zamyka stronę', 'Odświeża stronę (jak F5)', 'Cofa nawigację', 'Nic'], correctAnswer: 1 },
      { id: 'q2.2-7', question: 'Jaka jest różnica między page.goBack() a browser back?', options: ['Brak różnicy', 'goBack() to programowy odpowiednik przycisku Wstecz w przeglądarce', 'goBack() działa szybciej', 'goBack() nie działa w headless'], correctAnswer: 1 },
      { id: 'q2.2-8', question: 'Co to jest baseURL?', options: ['Nic', 'Bazowy URL dodawany do ścieżek względnych w page.goto()', 'URL API', 'Strona startowa'], correctAnswer: 1 },
      { id: 'q2.2-9', question: 'Jak obsłużyć SSL errors?', options: ['Nie da się', 'ignoreHTTPSErrors: true w context options', 'Tylko certyfikat', 'Wyłącz HTTPS'], correctAnswer: 1 },
      { id: 'q2.2-10', question: 'Jak sprawdzić response status po nawigacji?', options: ['Nie da się', 'const resp = await page.goto(url); resp?.status()', 'Tylko w logach', 'Przez console.log'], correctAnswer: 1 },
    ],
    references: [
      { title: 'Page.goto() API', url: 'https://playwright.dev/docs/api/class-page#page-goto' },
      { title: 'Navigation Guide', url: 'https://playwright.dev/docs/navigations' },
    ],
    tipsAndTricks: [
      '💡 Dla SPA zawsze używaj networkidle - load może być za wcześnie.',
      '💡 baseURL w configu upraszcza wszystkie nawigacje w testach.',
      '💡 Blokuj zbędne zasoby (fonty, analytics, obrazy) dla szybszych testów.',
    ],
    commonMistakes: [
      { mistake: 'Używanie load dla SPA', solution: 'SPA ładują treść dynamicznie po load. Używaj networkidle lub waitForURL.' },
      { mistake: 'Brak obsługi timeout', solution: 'Zawsze ustaw rozsądny timeout dla page.goto() w zależności od środowiska.' },
    ],
  },
};
