import type { Lesson } from '../../../renderer/types';
export const lesson4_2: Lesson = {
  id: '4.2', moduleId: 4, title: 'iFrames i Nested Frames', duration: '90 min',
  description: 'Opanuj pracę z iframe: lokalizowanie, interakcje, nested frames i cross-origin',
  order: 2, difficulty: 'intermediate',
  tags: ['iframe', 'frames', 'nested', 'frameLocator', 'cross-origin', 'sandbox'],
  content: {
    objective: `Po ukończeniu tej lekcji będziesz umiał:
- Lokalizować iframe używając frameLocator()
- Interaktywnie pracować z elementami wewnątrz iframe
- Obsługiwać zagnieżdżone (nested) iframes
- Radzić sobie z cross-origin iframes
- Testować sandboxed iframes i dynamiczne iframe`,
    theory: `# 4.2: iFrames i Nested Frames

## frameLocator() – nowoczesne API

\`\`\`typescript
// Znajdź iframe i pracuj wewnątrz niego
const frame = page.frameLocator('#my-iframe');

// Interakcja z elementami w iframe
await frame.locator('button').click();
await frame.getByLabel('Email').fill('test@test.pl');
await expect(frame.locator('.message')).toHaveText('OK');

// Alternatywnie: page.frame() – legacy API
const legacyFrame = page.frame({ name: 'iframe-name' });
\`\`\`

## Nested iframes (zagnieżdżone)

\`\`\`typescript
// Poziom 1 → Poziom 2 → Poziom 3
const level3 = page
  .frameLocator('#frame-level-1')
  .frameLocator('#frame-level-2')
  .frameLocator('#frame-level-3');

await level3.locator('button.deep').click();
\`\`\`

## Lokalizowanie iframe

\`\`\`typescript
// Po selektorze CSS elementu iframe
page.frameLocator('iframe[title="Payment"]');

// Po nazwie (name attribute)
page.frameLocator('iframe[name="checkout"]');

// Po URL (używając page.frame)
const frame = page.frames().find(f => f.url().includes('/payment'));
\`\`\`

## Czekanie na załadowanie iframe

\`\`\`typescript
const frame = page.frameLocator('#dynamic-iframe');
// Czekaj aż frame się pojawi
await frame.locator('button').waitFor({ state: 'attached' });

// Lub czekaj na konkretny element
await expect(frame.locator('.loaded')).toBeVisible({ timeout: 10000 });
\`\`\`

## Dynamiczne iframe

\`\`\`typescript
// Iframe dodawany po akcji użytkownika
await page.click('button:has-text("Load Widget")');
// Poczekaj aż iframe się pojawi
const widgetFrame = page.frameLocator('#widget-frame');
await expect(widgetFrame.locator('.widget-content')).toBeVisible();
\`\`\`

## Cross-origin iframe

\`\`\`typescript
// Cross-origin ogranicza dostęp do DOM, ale Playwright sobie radzi!
const stripeFrame = page.frameLocator('iframe[src*="stripe.com"]');
await stripeFrame.getByPlaceholder('Card number').fill('4242424242424242');
await stripeFrame.getByPlaceholder('MM / YY').fill('12/28');
await stripeFrame.getByPlaceholder('CVC').fill('123');
\`\`\`

## Sandbox iframe

\`\`\`typescript
// Jeśli iframe ma sandbox="allow-scripts" – OK
const sandboxedFrame = page.frameLocator('iframe[sandbox]');
await sandboxedFrame.locator('button').click(); // działa!

// Jeśli sandbox jest restrykcyjny – niektóre akcje mogą być zablokowane
// allow-forms, allow-popups, allow-top-navigation itd.
\`\`\`

## Wszystkie ramki na stronie

\`\`\`typescript
const allFrames = page.frames();
for (const f of allFrames) {
  console.log('Frame:', f.name(), f.url());
}

// mainFrame() – główna ramka strony
const mainFrame = page.mainFrame();
\`\`\`

## Iframe Page Object pattern

\`\`\`typescript
class PaymentIframe {
  private frame: ReturnType<Page['frameLocator']>;
  constructor(page: Page) {
    this.frame = page.frameLocator('iframe[title="Payment"]');
  }
  async fillCard(number: string, exp: string, cvc: string) {
    await this.frame.getByPlaceholder('Card number').fill(number);
    await this.frame.getByPlaceholder('MM / YY').fill(exp);
    await this.frame.getByPlaceholder('CVC').fill(cvc);
  }
  async submit() {
    await this.frame.getByRole('button', { name: 'Pay' }).click();
  }
}
\`\`\``,
    codeExamples: [
      `import { test, expect } from '@playwright/test';
test('interakcja z iframe', async ({ page }) => {
  await page.goto('https://example.com/embedded-form');
  const frame = page.frameLocator('#form-iframe');
  await frame.getByLabel('Name').fill('Jan');
  await frame.getByLabel('Email').fill('jan@test.pl');
  await frame.getByRole('button', { name: 'Submit' }).click();
  await expect(frame.locator('.success')).toBeVisible();
});`,
      `test('nested iframes – 2 poziomy', async ({ page }) => {
  const innerFrame = page
    .frameLocator('#outer-frame')
    .frameLocator('#inner-frame');
  await expect(innerFrame.locator('h1')).toHaveText('Inner Content');
  await innerFrame.locator('button').click();
});`,
    ],
    exercises: [
      { id: 'ex-4.2-1', title: 'Podstawowa interakcja z iframe', description: 'Znajdź iframe i wypełnij formularz wewnątrz.' },
      { id: 'ex-4.2-2', title: 'Nested iframe (2 poziomy)', description: 'Przejdź przez 2 poziomy zagnieżdżenia do elementu docelowego.' },
      { id: 'ex-4.2-3', title: 'Payment gateway (Stripe/PayPal)', description: 'Zasymuluj wypełnienie formularza płatności w iframe.' },
      { id: 'ex-4.2-4', title: 'Dynamiczny iframe', description: 'Poczekaj na pojawienie się iframe po akcji użytkownika.' },
      { id: 'ex-4.2-5', title: 'Cross-origin iframe', description: 'Interakcja z iframe z innego originu.' },
    ],
    quiz: [
      { id: 'q4.2-1', question: 'Co to jest frameLocator()?', options: ['Nic', 'API do lokalizowania iframe i pracy z elementami wewnątrz', 'Lokalizator dla obrazów', 'Nowa przeglądarka'], correctAnswer: 1 },
      { id: 'q4.2-2', question: 'Jaka jest różnica między iframe a frame?', options: ['To samo', '<iframe> to HTML5, <frame> jest przestarzały (HTML4)', 'Frame nie istnieje', 'Iframe jest szybszy'], correctAnswer: 1 },
      { id: 'q4.2-3', question: 'Jak wybrać element w nested iframe?', options: ['Nie da się', 'Łańcuch frameLocator().frameLocator()... tyle razy ile poziomów', 'Tylko CSS', 'Przez XPath'], correctAnswer: 1 },
      { id: 'q4.2-4', question: 'Co robi sandbox attribute w iframe?', options: ['Nic', 'Nakłada restrykcje na iframe (allow-scripts, allow-forms, etc.)', 'Przyspiesza ładowanie', 'Wyłącza iframe'], correctAnswer: 1 },
      { id: 'q4.2-5', question: 'Co to jest mainFrame()?', options: ['Ramka iframe', 'Główna ramka strony (nie iframe)', 'Pierwszy iframe', 'Ostatnia ramka'], correctAnswer: 1 },
      { id: 'q4.2-6', question: 'Jak czekać na załadowanie iframe?', options: ['waitForTimeout', 'Użyj expect(frame.locator(element)).toBeVisible()', 'Nie trzeba', 'Tylko reload'], correctAnswer: 1 },
      { id: 'q4.2-7', question: 'Co to jest cross-origin iframe?', options: ['Iframe z tym samym originem', 'Iframe którego src wskazuje na inny origin (domenę)', 'Iframe bez src', 'Iframe z sandbox'], correctAnswer: 1 },
      { id: 'q4.2-8', question: 'Jak znaleźć iframe po nazwie?', options: ['Nie da się', 'page.frame({ name: "nazwa" }) lub frameLocator(\'iframe[name="nazwa"]\')', 'Tylko URL', 'Przez ID'], correctAnswer: 1 },
      { id: 'q4.2-9', question: 'Co się stanie gdy frameLocator pasuje do wielu iframe?', options: ['Nic', 'Strict mode rzuci błędem', 'Zwróci pierwszy', 'Zwróci wszystkie'], correctAnswer: 1 },
      { id: 'q4.2-10', question: 'Jak obsłużyć dynamicznie dodawany iframe?', options: ['Nie da się', 'Poczekaj aż iframe się pojawi (expect + toBeVisible)', 'Tylko page.reload()', 'Przez setTimeout'], correctAnswer: 1 },
    ],
    references: [
      { title: 'Playwright Frames Guide', url: 'https://playwright.dev/docs/frames' },
      { title: 'frameLocator API', url: 'https://playwright.dev/docs/api/class-framelocator' },
    ],
    tipsAndTricks: [
      '💡 frameLocator() jest lazy – nie musisz czekać aż iframe się załaduje przed stworzeniem lokatora.',
      '💡 Dla nested iframes: łańcuchuj frameLocator() tyle razy ile poziomów.',
      '💡 Cross-origin iframe: Playwright radzi sobie z CORS przy testowaniu.',
      '💡 page.frames() zwraca wszystkie ramki – przydatne do debugowania struktury.',
    ],
    commonMistakes: [
      { mistake: 'Używanie page.locator() bezpośrednio na elementach iframe', solution: 'Zawsze używaj frameLocator() – elementy wewnątrz iframe nie są dostępne z poziomu page.locator().' },
      { mistake: 'Nieczekanie na załadowanie iframe', solution: 'Dynamiczne iframe mogą się ładować asynchronicznie. Użyj expect().toBeVisible() na elemencie wewnątrz.' },
    ],
  },
};
