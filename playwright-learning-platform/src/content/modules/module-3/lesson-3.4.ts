import type { Lesson } from '../../../renderer/types';

export const lesson3_4: Lesson = {
  id: '3.4', moduleId: 3, title: 'Custom Assertions i Helper Functions', duration: '75 min',
  description: 'Twórz własne matchery, helpery, generatory danych i organizuj kod testowy profesjonalnie',
  order: 4, difficulty: 'beginner',
  tags: ['custom', 'helpers', 'utils', 'organization', 'matchers', 'typescript'],
  content: {
    objective: `Po ukończeniu tej lekcji będziesz umiał:
- Tworzyć custom matchers z expect.extend()
- Budować helper functions dla akcji, waitów i danych
- Organizować utils/ folder profesjonalnie
- Pisać type-safe helpery w TypeScript`,
    theory: `# 3.4: Custom Assertions i Helper Functions

## Custom Matchers – expect.extend()

\`\`\`typescript
expect.extend({
  toBeValidEmail(received: string) {
    const regex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
    const pass = regex.test(received);
    return {
      pass,
      message: () => pass
        ? \`Expected \${this.utils.printReceived(received)} not to be a valid email\`
        : \`Expected \${this.utils.printReceived(received)} to be a valid email\`,
    };
  },

  toBeWithinRange(received: number, min: number, max: number) {
    const pass = received >= min && received <= max;
    return {
      pass,
      message: () => \`Expected \${received} \${this.isNot ? 'not ' : ''}to be within \${min}-\${max}\`,
    };
  },
});

// Użycie
expect('test@example.com').toBeValidEmail();
expect(50).toBeWithinRange(0, 100);
\`\`\`

## this.utils – pomocnicze funkcje

\`\`\`typescript
expect.extend({
  toBeEmptyList(received: any[]) {
    const pass = Array.isArray(received) && received.length === 0;
    return {
      pass,
      message: () =>
        \`Expected \${this.utils.printReceived(received)}\${this.isNot ? ' not' : ''} to be an empty list\`,
    };
  },
});
\`\`\`

## Helper Functions – organizacja

\`\`\`
utils/
├── assertions.helper.ts    # custom matchers
├── wait.helper.ts          # custom wait conditions
├── form.helper.ts          # form filling helpers
├── auth.helper.ts          # authentication helpers
├── data.helper.ts          # test data generators
├── api.helper.ts           # API request helpers
├── date.helper.ts          # date/time utilities
├── file.helper.ts          # file operations
└── logger.helper.ts        # logging utilities
\`\`\`

## Action Helpers

\`\`\`typescript
// utils/form.helper.ts
import { Page } from '@playwright/test';

export async function fillLoginForm(page: Page, email: string, password: string) {
  await page.getByLabel('Email').fill(email);
  await page.getByLabel('Password').fill(password);
  await page.getByRole('button', { name: 'Login' }).click();
}

export async function selectAndVerify(
  page: Page,
  selector: string,
  value: string,
  expectedText: string
) {
  await page.locator(selector).selectOption(value);
  await expect(page.locator(selector)).toHaveValue(value);
}
\`\`\`

## Wait Helpers

\`\`\`typescript
// utils/wait.helper.ts
export async function waitForNoSpinners(page: Page) {
  await page.locator('.spinner, .loading').waitFor({ state: 'hidden' });
}

export async function waitForElementCount(page: Page, locator: string, count: number) {
  await page.waitForFunction(
    (sel, cnt) => document.querySelectorAll(sel).length === cnt,
    locator, count
  );
}

export async function waitForLocalStorage(page: Page, key: string, value: string) {
  await page.waitForFunction(
    (k, v) => localStorage.getItem(k) === v,
    key, value
  );
}
\`\`\`

## Data Helpers

\`\`\`typescript
// utils/data.helper.ts
import { faker } from '@faker-js/faker';

export function generateUser(overrides: Partial<User> = {}): User {
  return {
    name: faker.person.fullName(),
    email: faker.internet.email(),
    phone: faker.phone.number(),
    ...overrides,
  };
}

export function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}
\`\`\`

## Retry Helpers

\`\`\`typescript
// utils/retry.helper.ts
export async function retry<T>(
  fn: () => Promise<T>,
  maxAttempts: number = 3,
  delay: number = 1000
): Promise<T> {
  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    try {
      return await fn();
    } catch (err) {
      if (attempt === maxAttempts - 1) throw err;
      await new Promise(r => setTimeout(r, delay * Math.pow(2, attempt)));
    }
  }
  throw new Error('Unreachable');
}
\`\`\`

## Screenshot Helpers

\`\`\`typescript
// utils/screenshot.helper.ts
export async function screenshotOnFailure(page: Page, testInfo: TestInfo) {
  if (testInfo.status === 'failed') {
    const name = testInfo.title.replace(/\\s+/g, '-').toLowerCase();
    await page.screenshot({ path: \`screenshots/failures/\${name}.png\`, fullPage: true });
  }
}
\`\`\`

## Pagination Helpers

\`\`\`typescript
// utils/pagination.helper.ts
export async function collectAllPages<T>(
  request: APIRequestContext,
  url: string,
  extractItems: (data: any) => T[],
  maxPages: number = 50
): Promise<T[]> {
  const items: T[] = [];
  for (let page = 1; page <= maxPages; page++) {
    const resp = await request.get(\`\${url}?page=\${page}\`);
    const data = await resp.json();
    const pageItems = extractItems(data);
    if (pageItems.length === 0) break;
    items.push(...pageItems);
  }
  return items;
}
\`\`\`

## TypeScript Type-Safe Helpers

\`\`\`typescript
// utils/assertions.helper.ts
export function assertType<T>(value: unknown, check: (v: unknown) => v is T): T {
  if (!check(value)) {
    throw new Error(\`Expected value of type \${typeof value} to match type guard\`);
  }
  return value;
}

export function isUser(obj: unknown): obj is User {
  return (
    typeof obj === 'object' &&
    obj !== null &&
    'name' in obj &&
    'email' in obj
  );
}
// Użycie: const user = assertType(apiResponse, isUser);
\`\`\`

## Dobra praktyka: rejestrowanie custom matchers globalnie

\`\`\`typescript
// utils/matchers.ts – rejestruj raz w globalSetup
import { expect } from '@playwright/test';
expect.extend({ toBeValidEmail, toBeWithinRange, /* ... */ });
\`\`\``,
    codeExamples: [
      `// Kompletny helper: form + retry + screenshot
import { Page, TestInfo, expect } from '@playwright/test';

export async function safeFillForm(
  page: Page,
  fields: Record<string, string>,
  submitLabel: string,
  testInfo: TestInfo
) {
  for (const [label, value] of Object.entries(fields)) {
    await page.getByLabel(label).fill(value);
  }
  await page.getByRole('button', { name: submitLabel }).click();
  // Verify success or take screenshot
  try {
    await expect(page.locator('.success-message')).toBeVisible({ timeout: 5000 });
  } catch {
    await page.screenshot({
      path: \`screenshots/failures/form-\${Date.now()}.png\`,
      fullPage: true,
    });
    throw new Error('Form submission failed');
  }
}`,
      `// Custom matcher: toBeValidJSON
expect.extend({
  toBeValidJSON(received: string) {
    try { JSON.parse(received); return { pass: true, message: () => '' }; }
    catch { return { pass: false, message: () => \`Expected valid JSON but got: \${received}\` }; }
  },
});
test('valid JSON', () => {
  expect('{"name":"Jan"}').toBeValidJSON();
});`,
    ],
    exercises: [
      { id: 'ex-3.4-1', title: 'Custom matcher toBeValidEmail()', description: 'Stwórz i użyj matchera walidującego adres email.' },
      { id: 'ex-3.4-2', title: 'Form filling helper', description: 'Zbuduj helper fillLoginForm(page, email, password).' },
      { id: 'ex-3.4-3', title: 'Wait helper for spinners', description: 'Stwórz waitForNoSpinners() który czeka na zniknięcie loaderów.' },
      { id: 'ex-3.4-4', title: 'Data generator', description: 'Stwórz generateUser() z losowymi danymi.' },
      { id: 'ex-3.4-5', title: 'Retry helper z exponential backoff', description: 'Zaimplementuj funkcję retry(fn, maxAttempts, delay).' },
    ],
    quiz: [
      { id: 'q3.4-1', question: 'Co to jest expect.extend()?', options: ['Nic', 'API do tworzenia niestandardowych matcherów', 'Rozszerzenie Playwright', 'Plugin'], correctAnswer: 1 },
      { id: 'q3.4-2', question: 'Jaki format zwraca custom matcher?', options: ['boolean', '{ pass: boolean, message: () => string }', 'string', 'number'], correctAnswer: 1 },
      { id: 'q3.4-3', question: 'Co to jest this.isNot w custom matcher?', options: ['Nic', 'Flaga czy użyto .not – pomaga budować poprawne komunikaty', 'Negacja', 'Błąd'], correctAnswer: 1 },
      { id: 'q3.4-4', question: 'Kiedy tworzyć custom assertion vs helper function?', options: ['Zawsze helper', 'Custom assertion gdy chcesz używać expect().twojaNazwa(), helper dla złożonych akcji', 'Zawsze custom', 'Obojętnie'], correctAnswer: 1 },
      { id: 'q3.4-5', question: 'Gdzie organizować helper functions?', options: ['Wszędzie', 'W utils/ podzielone na domeny (form, auth, wait, data, API)', 'W testach', 'W page objects'], correctAnswer: 1 },
      { id: 'q3.4-6', question: 'Co to jest exponential backoff w retry?', options: ['Nic', 'Opóźnienie rośnie wykładniczo: 1s, 2s, 4s, 8s...', 'Stałe opóźnienie', 'Brak opóźnienia'], correctAnswer: 1 },
      { id: 'q3.4-7', question: 'Jak zrobić type-safe helper w TypeScript?', options: ['Nie da się', 'Używając generics <T> i type guards', 'Tylko any', 'Przez komentarze'], correctAnswer: 1 },
      { id: 'q3.4-8', question: 'Co to jest this.utils w custom matcher?', options: ['Nic', 'Zestaw funkcji pomocniczych (printReceived, matcherHint)', 'Biblioteka', 'Logger'], correctAnswer: 1 },
      { id: 'q3.4-9', question: 'Jak zarejestrować custom matchers globalnie?', options: ['Nie da się', 'expect.extend({...}) w globalSetup lub w pliku importowanym przez wszystkie testy', 'Tylko per test', 'W package.json'], correctAnswer: 1 },
      { id: 'q3.4-10', question: 'Kiedy użyć helper zamiast inline kodu?', options: ['Nigdy', 'Gdy ta sama sekwencja powtarza się w 3+ testach – DRY', 'Zawsze', 'Tylko dla API'], correctAnswer: 1 },
    ],
    references: [
      { title: 'Playwright Custom Matchers', url: 'https://playwright.dev/docs/test-assertions#custom-expect-matchers' },
      { title: 'Jest expect.extend()', url: 'https://jestjs.io/docs/expect#expectextendmatchers' },
    ],
    tipsAndTricks: [
      '💡 Custom matchers pisz gdy chcesz expect().twojaFunkcja() – naturalne API.',
      '💡 Helpery pisz dla powtarzalnych akcji: wypełnianie formularzy, logowanie, waitowanie.',
      '💡 Trzymaj helpery w utils/ z podziałem na domeny – nie jeden wielki plik.',
      '💡 this.utils.printReceived() daje ładnie sformatowane wartości w komunikatach błędów.',
      '💡 Rejestruj custom matchers w globalSetup – dostępne we wszystkich testach.',
    ],
    commonMistakes: [
      { mistake: 'Wszystko w jednym utils.ts', solution: 'Podziel na domeny: form.helper.ts, auth.helper.ts, wait.helper.ts, data.helper.ts.' },
      { mistake: 'Brak type safety w helperach', solution: 'Używaj TypeScript generics i type guards w swoich helperach.' },
    ],
  },
};
