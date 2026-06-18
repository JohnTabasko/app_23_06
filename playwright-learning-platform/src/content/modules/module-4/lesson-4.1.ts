import type { Lesson } from '../../../renderer/types';
export const lesson4_1: Lesson = {
  id: '4.1', moduleId: 4, title: 'Multiple Pages i Windows', duration: '90 min',
  description: 'Opanuj obsługę wielu kart, okien i popupów w Playwright',
  order: 1, difficulty: 'intermediate',
  tags: ['multi-page', 'popup', 'tabs', 'windows', 'cross-page', 'bringToFront'],
  content: {
    objective: `Po ukończeniu tej lekcji będziesz umiał:
- Otwierać i wykrywać nowe strony/popupy
- Przełączać się między wieloma stronami
- Obsługiwać OAuth i popup authentication
- Zarządzać cyklem życia stron (otwieranie, używanie, zamykanie)
- Komunikować się między stronami (postMessage, localStorage)`,
    theory: `# 4.1: Multiple Pages i Windows

## Wykrywanie nowych stron

\`\`\`typescript
// Metoda 1: page.waitForEvent('popup') – gdy kliknięcie otwiera nowe okno
const [popup] = await Promise.all([
  page.waitForEvent('popup'),
  page.click('a[target="_blank"]'),
]);
await popup.waitForLoadState();
await expect(popup).toHaveTitle('Nowa strona');

// Metoda 2: context.waitForEvent('page') – każda nowa strona w kontekście
const [newPage] = await Promise.all([
  context.waitForEvent('page'),
  page.click('button#open-new-tab'),
]);

// Metoda 3: context.on('page') – nasłuchiwanie ciągłe
context.on('page', async (newPage) => {
  await newPage.waitForLoadState();
  console.log('Nowa strona:', newPage.url());
});
\`\`\`

## Przełączanie między stronami

\`\`\`typescript
// bringToFront() – aktywuj konkretną stronę
await popup.bringToFront();
await expect(popup).toHaveTitle(/Popup/);

// Wróć do oryginalnej strony
await page.bringToFront();

// Wszystkie strony w kontekście
const allPages = context.pages();
console.log('Liczba stron:', allPages.length);

// Znajdź stronę po URL
const targetPage = context.pages().find(p => p.url().includes('/dashboard'));
await targetPage?.bringToFront();
\`\`\`

## Zamykanie stron

\`\`\`typescript
await popup.close();
// Sprawdź czy strona została zamknięta
expect(popup.isClosed()).toBeTruthy();

// Nasłuchuj zamknięcia
page.on('close', () => console.log('Strona zamknięta'));
\`\`\`

## OAuth/Payment popup flow

\`\`\`typescript
test('OAuth popup flow', async ({ page }) => {
  const [popup] = await Promise.all([
    page.waitForEvent('popup'),
    page.click('button:has-text("Login with Google")'),
  ]);
  await popup.waitForLoadState();
  await popup.fill('input[type="email"]', 'user@gmail.com');
  await popup.click('button:has-text("Next")');
  // Po OAuth popup sam się zamyka
  await popup.waitForEvent('close');
  // Sprawdź czy główna strona jest zalogowana
  await expect(page.locator('.user-avatar')).toBeVisible();
});
\`\`\`

## Cross-page communication

\`\`\`typescript
// localStorage – współdzielone w tym samym kontekście
await page.evaluate(() => localStorage.setItem('key', 'value'));
const [newPage] = await Promise.all([
  context.waitForEvent('page'),
  page.click('text=Open'),
]);
const value = await newPage.evaluate(() => localStorage.getItem('key'));
expect(value).toBe('value'); // ✅ współdzielone!

// postMessage – dla cross-origin
await page.evaluate(() => {
  window.open('https://other-origin.com', 'popup');
  popup.postMessage({ type: 'GREETING', data: 'hello' }, '*');
});
\`\`\`

## Page lifecycle – dobre praktyki

\`\`\`typescript
test('zarządzanie wieloma stronami', async ({ page }) => {
  const pages: Page[] = [page];
  // Otwórz 3 dodatkowe strony
  for (let i = 0; i < 3; i++) {
    const [newPage] = await Promise.all([
      page.context().waitForEvent('page'),
      page.click('text=Open link'),
    ]);
    await newPage.waitForLoadState();
    pages.push(newPage);
  }
  // Pracuj z każdą
  for (const p of pages) {
    await p.bringToFront();
    await expect(p.locator('h1')).toBeVisible();
  }
  // Cleanup
  for (const p of pages.slice(1)) {
    await p.close();
  }
  expect(page.context().pages().length).toBe(1);
});
\`\`\``,
    codeExamples: [
      `import { test, expect } from '@playwright/test';
test('multi-page: OAuth popup', async ({ page }) => {
  await page.goto('https://example.com/login');
  const [popup] = await Promise.all([
    page.waitForEvent('popup'),
    page.click('text=Sign in with Google'),
  ]);
  await popup.waitForLoadState();
  expect(popup.url()).toContain('accounts.google.com');
  await popup.close();
});`,
      `test('przełączanie między stronami', async ({ page }) => {
  await page.goto('https://example.com');
  const page2 = await page.context().newPage();
  await page2.goto('https://example.com/about');
  await page.bringToFront();
  await page2.bringToFront();
  await page2.close();
  expect(page2.isClosed()).toBeTruthy();
});`,
    ],
    exercises: [
      { id: 'ex-4.1-1', title: 'Wykryj i obsłuż popup', description: 'Kliknij link target=_blank i przechwyć nową stronę.' },
      { id: 'ex-4.1-2', title: 'Przełączanie między 3 stronami', description: 'Otwórz 3 strony, przełączaj się między nimi używając bringToFront().' },
      { id: 'ex-4.1-3', title: 'OAuth popup flow', description: 'Zasymuluj przepływ OAuth: otwórz popup, wypełnij, zamknij, zweryfikuj stan.' },
      { id: 'ex-4.1-4', title: 'Cross-page localStorage', description: 'Zweryfikuj że localStorage jest współdzielone między stronami w tym samym kontekście.' },
      { id: 'ex-4.1-5', title: 'Page lifecycle management', description: 'Otwórz wiele stron, śledź je, zamknij i zweryfikuj cleanup.' },
    ],
    quiz: [
      { id: 'q4.1-1', question: 'Co robi page.waitForEvent("popup")?', options: ['Nic', 'Czeka na otwarcie nowego okna/popupu po akcji', 'Zamyka popup', 'Otwiera popup'], correctAnswer: 1 },
      { id: 'q4.1-2', question: 'Jaka jest różnica między popup a new page?', options: ['To samo', 'Popup to okno otwarte przez window.open(), newPage to każda nowa strona w kontekście', 'Popup nie istnieje', 'NewPage to tylko tab'], correctAnswer: 1 },
      { id: 'q4.1-3', question: 'Co robi bringToFront()?', options: ['Nic', 'Aktywuje stronę – ustawia ją jako aktywną kartę', 'Zamyka stronę', 'Odświeża stronę'], correctAnswer: 1 },
      { id: 'q4.1-4', question: 'Jak pobrać wszystkie strony w kontekście?', options: ['Nie da się', 'context.pages()', 'page.all()', 'browser.tabs()'], correctAnswer: 1 },
      { id: 'q4.1-5', question: 'Co się stanie z child pages gdy zamkniesz przeglądarkę?', options: ['Zostaną otwarte', 'Wszystkie strony zostaną automatycznie zamknięte', 'Przeniosą się', 'Nic'], correctAnswer: 1 },
      { id: 'q4.1-6', question: 'Jak sprawdzić czy strona została zamknięta?', options: ['Nie da się', 'page.isClosed()', 'page.closed', 'page.status'], correctAnswer: 1 },
      { id: 'q4.1-7', question: 'Jak komunikować się między stronami?', options: ['Nie da się', 'Przez localStorage (ten sam context) lub postMessage', 'Tylko przez URL', 'Przez console.log'], correctAnswer: 1 },
      { id: 'q4.1-8', question: 'Co to jest window.opener?', options: ['Nic', 'Referencja do strony która otworzyła popup', 'Nowe okno', 'Zamknięte okno'], correctAnswer: 1 },
      { id: 'q4.1-9', question: 'Jak obsłużyć OAuth popup?', options: ['Nie da się', 'waitForEvent("popup") → interakcja w popupie → waitForEvent("close")', 'Tylko przez API', 'Przez cookies'], correctAnswer: 1 },
      { id: 'q4.1-10', question: 'Jak zapobiegać memory leaks przy wielu stronach?', options: ['Nic nie robić', 'Zawsze zamykaj strony po użyciu i usuwaj referencje', 'Tylko refresh', 'Nowy browser'], correctAnswer: 1 },
    ],
    references: [
      { title: 'Multi-page Guide', url: 'https://playwright.dev/docs/pages' },
      { title: 'Page Events', url: 'https://playwright.dev/docs/api/class-page#page-event-popup' },
    ],
    tipsAndTricks: [
      '💡 Zawsze używaj Promise.all z waitForEvent + akcją otwierającą – unikniesz race conditions.',
      '💡 context.pages() zwraca wszystkie strony – użyj .find() do znalezienia konkretnej po URL.',
      '💡 localStorage jest współdzielone w tym samym kontekście – świetne do cross-page state.',
      '💡 Po OAuth/zewnętrznym popupie nasłuchuj eventu "close" – potwierdza zakończenie flow.',
    ],
    commonMistakes: [
      { mistake: 'Zapominanie o Promise.all przy waitForEvent + click', solution: 'Bez Promise.all popup może się otworzyć zanim zaczniesz nasłuchiwać.' },
      { mistake: 'Brak cleanup stron', solution: 'Zawsze zamykaj dodatkowe strony – zostawione otwarte zużywają pamięć.' },
    ],
  },
};
