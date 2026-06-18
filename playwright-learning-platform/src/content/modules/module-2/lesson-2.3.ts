import type { Lesson } from '../../../renderer/types';

export const lesson2_3: Lesson = {
  id: '2.3', moduleId: 2, title: 'Selektory - Comprehensive Deep Dive', duration: '180 min',
  description: 'Opanuj wszystkie strategie selektorów: CSS, Text, Role, Test ID, XPath, Layout i więcej',
  order: 3, difficulty: 'beginner',
  tags: ['selektory', 'CSS', 'XPath', 'text', 'role', 'testid', 'shadow-dom', 'iframe'],
  content: {
    objective: `Po ukończeniu tej lekcji będziesz umiał:
- Wybrać odpowiednią strategię selektora dla każdej sytuacji
- Budować odporne selektory (resilient selectors)
- Używać reguły priorytetu: test-id > role > label > placeholder > text > CSS > XPath
- Pracować z iframe i Shadow DOM
- Debugować problemy z selektorami`,
    theory: `# 2.3: Selektory - Deep Dive

## Priorytet selektorów (od najlepszego)

| Priorytet | Strategia | Przykład | Odporność |
|-----------|-----------|----------|-----------|
| 🥇 1 | **Test ID** | page.getByTestId('submit-btn') | ★★★★★ |
| 🥈 2 | **Role** | page.getByRole('button', { name: 'Submit' }) | ★★★★ |
| 🥉 3 | **Label** | page.getByLabel('Email') | ★★★★ |
| 4 | **Placeholder** | page.getByPlaceholder('Enter email') | ★★★ |
| 5 | **Text** | page.getByText('Submit') | ★★★ |
| 6 | **Alt Text** | page.getByAltText('Logo') | ★★ |
| 7 | **Title** | page.getByTitle('More info') | ★★ |
| 8 | **CSS** | page.locator('.btn-primary') | ★ |
| 9 | **XPath** | page.locator('//button[@type="submit"]') | ★ |

## 1. CSS Selectors

\`\`\`typescript
// Podstawowe
page.locator('button');                    // tag
page.locator('.btn-primary');              // klasa
page.locator('#submit');                   // ID
page.locator('[data-testid="login"]');     // atrybut

// Combinators
page.locator('form .input');               // descendant (spacja)
page.locator('form > .input');             // child (>)
page.locator('h1 + p');                    // adjacent sibling (+)
page.locator('h1 ~ p');                    // general sibling (~)

// Attribute selectors
page.locator('[data-active]');             // ma atrybut
page.locator('[data-value="5"]');          // dokładnie
page.locator('[class*="btn"]');            // zawiera
page.locator('[class^="btn-"]');           // zaczyna się
page.locator('[class$="-primary"]');       // kończy się

// Pseudo-classes
page.locator('button:hover');
page.locator('input:focus');
page.locator('input:enabled');
page.locator('input:disabled');
page.locator('li:first-child');
page.locator('li:last-child');
page.locator('li:nth-child(2)');
page.locator('button:not(.disabled)');
\`\`\`

## 2. Text Selectors

\`\`\`typescript
page.getByText('Submit');                  // dokładny tekst
page.getByText('Submit', { exact: true }); // case-sensitive
page.getByText(/submit/i);                 // regex
page.getByText('Witaj').first();           // pierwszy z wielu
\`\`\`

## 3. Role Selectors (accessibility-first!)

\`\`\`typescript
page.getByRole('button', { name: 'Submit' });
page.getByRole('link', { name: /home/i });
page.getByRole('textbox', { name: 'Email' });
page.getByRole('checkbox', { name: 'Akceptuję regulamin' });
page.getByRole('radio', { name: 'Opcja A' });
page.getByRole('heading', { level: 1, name: 'Tytuł' });
page.getByRole('alert');
page.getByRole('dialog');
\`\`\`

## 4. Test ID Selectors (najlepsze!)

\`\`\`typescript
// HTML: <button data-testid="login-submit">Zaloguj</button>
page.getByTestId('login-submit');
page.getByTestId('user-menu');
\`\`\`

## 5. XPath Selectors

\`\`\`typescript
page.locator('//button[@type="submit"]');
page.locator('//div[contains(@class, "card")]');
page.locator('//span[text()="Witaj"]');
page.locator('//button[contains(text(), "Zapisz")]');
page.locator('//input[@name="email"]/ancestor::form');
page.locator('(//li[@class="item"])[3]');    // trzeci element
\`\`\`

## 6. Layout Selectors

\`\`\`typescript
page.locator('button:right-of(#email)');
page.locator('button:below(#email)');
page.locator('button:above(#submit)');
page.locator('button:left-of(#submit)');
page.locator('button:near(.submit-btn)');
\`\`\`

## 7. Chaining i filtrowanie

\`\`\`typescript
// Filtrowanie
const row = page.locator('tr').filter({ hasText: 'Kowalski' });
const activeBtn = page.locator('button').filter({ has: page.locator('.icon-active') });
const noDisabled = page.locator('button').filter({ hasNot: page.locator('[disabled]') });

// Union (lub)
const button = page.locator('button').or(page.locator('[role="button"]'));

// And (oba warunki)
const visibleEnabled = page.locator('button').and(page.locator(':not([disabled])'));

// nth
page.locator('li').first();
page.locator('li').last();
page.locator('li').nth(2);  // 0-indexed!
\`\`\`

## 8. Frames i Shadow DOM

\`\`\`typescript
// iFrame
const frame = page.frameLocator('#my-iframe');
await frame.locator('button').click();

// Nested iframes
const nested = page.frameLocator('#outer').frameLocator('#inner');
await nested.locator('input').fill('test');

// Shadow DOM
const shadowRoot = page.locator('custom-element');
await shadowRoot.locator('button').click();
\`\`\`

## 9. Resilient Selectors Strategy

\`\`\`typescript
// Zamiast jednego słabego selektora, łącz strategie:
const submitBtn = page.getByTestId('submit')
  .or(page.getByRole('button', { name: /submit|zapisz/i }))
  .or(page.locator('button[type="submit"]'));

// Dynamiczny fallback
async function findElement(page: Page) {
  // Próbuj od najlepszego do najgorszego
  const strategies = [
    () => page.getByTestId('submit-btn'),
    () => page.getByRole('button', { name: 'Submit' }),
    () => page.locator('.submit-button'),
  ];
  for (const strat of strategies) {
    const el = strat();
    if (await el.count() > 0) return el;
  }
  throw new Error('Nie znaleziono elementu!');
}
\`\`\`

## Strict Mode

Domyślnie Playwright rzuca błąd gdy selektor pasuje do **wielu** elementów:
\`\`\`typescript
// ❌ Error: strict mode violation
await page.locator('button').click(); // jeśli jest wiele buttonów

// ✅ Rozwiązania:
await page.locator('button').first().click();
await page.getByRole('button', { name: 'Submit' }).click();
\`\`\``,
    codeExamples: [
      `// Kompleksowy przykład selektorów
import { test, expect } from '@playwright/test';
test('różne strategie selektorów', async ({ page }) => {
  await page.setContent(\`
    <form>
      <label for="email">Email</label>
      <input id="email" data-testid="email-input" placeholder="Wpisz email" />
      <button type="submit" data-testid="submit-btn">Zaloguj</button>
    </form>
  \`);
  // 5 różnych strategii dla tego samego inputa:
  await page.getByTestId('email-input').fill('a@b.com');  // 🥇
  await page.getByLabel('Email').fill('a@b.com');          // 🥉
  await page.getByPlaceholder('Wpisz email').fill('a@b.com');
  await page.getByRole('textbox', { name: 'Email' }).fill('a@b.com'); // 🥈
  await page.locator('#email').fill('a@b.com');            // 8.
});`,
      `// Resilient selector z fallbackiem
test('odporny selektor z wieloma strategiami', async ({ page }) => {
  const submitBtn = page.getByTestId('submit')
    .or(page.getByRole('button', { name: /submit|zaloguj/i }))
    .or(page.locator('button[type="submit"]'));
  await expect(submitBtn).toBeVisible();
  await submitBtn.click();
});`,
    ],
    exercises: [
      { id: 'ex-2.3-1', title: 'Znajdź element 7 różnymi strategiami', description: 'Dla jednego elementu użyj test-id, role, label, placeholder, text, CSS, XPath.' },
      { id: 'ex-2.3-2', title: 'Resilient selector z or()', description: 'Zbuduj selektor który próbuje 3 różnych strategii.' },
      { id: 'ex-2.3-3', title: 'Layout selectors', description: 'Użyj near=, right-of=, below= do znalezienia elementu względem innego.' },
      { id: 'ex-2.3-4', title: 'Chain multiple filters', description: 'Połącz filter(), has() i hasText() dla precyzyjnej selekcji.' },
      { id: 'ex-2.3-5', title: 'iFrame navigation', description: 'Znajdź i kliknij element wewnątrz iframe.' },
      { id: 'ex-2.3-6', title: 'Shadow DOM piercing', description: 'Uzyskaj dostęp do elementu wewnątrz Shadow DOM.' },
      { id: 'ex-2.3-7', title: 'nth selectors i lista', description: 'Użyj first(), last(), nth() do pracy z listą elementów.' },
    ],
    quiz: [
      { id: 'q2.3-1', question: 'Jaka jest rekomendowana kolejność priorytetów selektorów?', options: ['CSS > XPath > Text', 'test-id > role > label > placeholder > text > CSS > XPath', 'XPath > CSS > test-id', 'Wszystko jedno'], correctAnswer: 1 },
      { id: 'q2.3-2', question: 'Czym różni się getByRole od getByText?', options: ['To samo', 'getByRole używa ARIA roles (accessibility), getByText szuka tekstu', 'getByRole jest wolniejszy', 'getByText nie działa'], correctAnswer: 1 },
      { id: 'q2.3-3', question: 'Kiedy użyć XPath zamiast CSS?', options: ['Nigdy', 'Gdy potrzebujesz złożonych warunków (contains text, ancestor, sibling axes)', 'Zawsze', 'Tylko na Firefox'], correctAnswer: 1 },
      { id: 'q2.3-4', question: 'Co to jest strict mode?', options: ['Tryb debugowania', 'Rzuca błąd gdy selektor pasuje do wielu elementów', 'Tryb produkcyjny', 'Wyłącza auto-waiting'], correctAnswer: 1 },
      { id: 'q2.3-5', question: 'Jak obsłużyć element w iframe?', options: ['Nie da się', 'Używając frameLocator()', 'Przez XPath', 'Przez page.evaluate()'], correctAnswer: 1 },
      { id: 'q2.3-6', question: 'Co robi locator.filter({ has: locator })?', options: ['Nic', 'Zawęża wyniki do tych zawierających podany locator wewnątrz', 'Dodaje elementy', 'Usuwa wszystkie'], correctAnswer: 1 },
      { id: 'q2.3-7', question: 'Jaka jest różnica między and() a or()?', options: ['To samo', 'and() zwraca przecięcie (oba warunki), or() zwraca sumę (dowolny warunek)', 'and() jest szybsze', 'or() nie istnieje'], correctAnswer: 1 },
      { id: 'q2.3-8', question: 'Co to są layout selectors?', options: ['Selektory CSS', 'Selektory oparte na pozycji: near=, right-of=, below=, above=, left-of=', 'Selektory tekstowe', 'Selektory XPath'], correctAnswer: 1 },
      { id: 'q2.3-9', question: 'Kiedy użyć data-testid?', options: ['Nigdy', 'Zawsze gdy to możliwe - to najbardziej odporny selektor', 'Tylko w testach jednostkowych', 'Tylko dla formularzy'], correctAnswer: 1 },
      { id: 'q2.3-10', question: 'Jak działa frameLocator?', options: ['Nie wiem', 'Lokalizuje iframe po selektorze i zwraca FrameLocator do pracy wewnątrz niego', 'Usuwa iframe', 'Tworzy nowy frame'], correctAnswer: 1 },
      { id: 'q2.3-11', question: 'Jaka jest różnica między first() a nth(0)?', options: ['Żadna', 'first() zwraca pierwszy element, nth(0) też - są równoważne', 'first() jest szybsze', 'nth(0) nie istnieje'], correctAnswer: 1 },
      { id: 'q2.3-12', question: 'Co robi locator.highlight()?', options: ['Nic', 'Podświetla element(y) w przeglądarce - świetne do debugowania', 'Usuwa element', 'Dodaje klasę CSS'], correctAnswer: 1 },
      { id: 'q2.3-13', question: 'Jak policzyć elementy pasujące do lokatora?', options: ['Nie da się', 'await locator.count()', 'locator.length', 'page.count()'], correctAnswer: 1 },
      { id: 'q2.3-14', question: 'Czym różni się getByLabel od getByPlaceholder?', options: ['To samo', 'getByLabel szuka po <label for="id">, getByPlaceholder po atrybucie placeholder', 'getByPlaceholder jest lepszy', 'getByLabel nie działa na inputach'], correctAnswer: 1 },
      { id: 'q2.3-15', question: 'Jak selectować element po wielu atrybutach?', options: ['Nie da się', 'Łącząc selektory: [data-type="user"][data-active="true"]', 'Tylko przez XPath', 'Przez JavaScript'], correctAnswer: 1 },
    ],
    references: [
      { title: 'Playwright Selectors', url: 'https://playwright.dev/docs/locators' },
      { title: 'CSS Selectors Reference', url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_selectors' },
      { title: 'XPath Guide', url: 'https://www.w3schools.com/xml/xpath_intro.asp' },
      { title: 'ARIA Roles', url: 'https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Roles' },
    ],
    tipsAndTricks: [
      '💡 Zawsze preferuj getByTestId() - to najbardziej odporny selektor, niezależny od zmian UI.',
      '💡 getByRole() jest świetny dla dostępności i nie zależy od klas CSS/tekstu.',
      '💡 Używaj or() do łączenia wielu strategii selekcji (fallback pattern).',
      '💡 frameLocator() dla iframe - nie próbuj selektorów CSS bezpośrednio!',
      '💡 highlight() to Twój przyjaciel przy debugowaniu selektorów.',
    ],
    commonMistakes: [
      { mistake: 'Używanie klas CSS jako selektorów (.btn-primary)', solution: 'Klasy CSS są generowane przez frameworki (CSS-in-JS, Tailwind) i często się zmieniają. Używaj data-testid.' },
      { mistake: 'Ignorowanie strict mode', solution: 'Gdy selektor pasuje do wielu elementów, Playwright rzuca błąd. Użyj .first() lub doprecyzuj selektor.' },
      { mistake: 'Głębokie zagnieżdżanie selektorów CSS', solution: 'footer > div > div:nth-child(3) > span jest bardzo kruche. Użyj data-testid lub getByRole().' },
    ],
  },
};
