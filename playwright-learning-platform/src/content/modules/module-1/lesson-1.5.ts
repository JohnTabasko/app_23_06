import type { Lesson } from '../../../renderer/types';

export const lesson1_5: Lesson = {
  id: '1.5',
  moduleId: 1,
  title: 'Pierwszy test - Anatomia testu Playwright',
  duration: '60 min',
  description: 'Napisz i zrozum swój pierwszy test Playwright - od importu po asercje i debugowanie',
  order: 5,
  difficulty: 'beginner',
  tags: ['pierwszy-test', 'syntax', 'asercje', 'debugging', 'fixtures', 'hooks'],
  content: {
    objective: `Po ukończeniu tej lekcji będziesz umiał:
- Napisać kompletny test Playwright od podstaw
- Używać \`test.describe\` do grupowania testów
- Stosować hooki (\`beforeEach\`, \`afterEach\`)
- Pisać asercje web-first
- Debugować testy używając Inspector i --debug
- Unikać najczęstszych błędów początkujących`,

    theory: `# 1.5: Pierwszy test - Anatomia

## Struktura pliku testowego

\`\`\`typescript
// 1. Importy
import { test, expect } from '@playwright/test';

// 2. Grupa testów (opcjonalnie)
test.describe('Strona główna', () => {
  
  // 3. Hook - przed każdym testem
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  // 4. Test
  test('powinna mieć poprawny tytuł', async ({ page }) => {
    // 5. Asercja
    await expect(page).toHaveTitle(/Playwright/);
  });
});
\`\`\`

## \`test()\` vs \`test.describe()\`

| Konstrukcja | Zastosowanie |
|-------------|-------------|
| \`test()\` | Pojedynczy test |
| \`test.describe()\` | Grupa powiązanych testów |
| \`test.describe.parallel()\` | Grupa testów uruchamiana równolegle |
| \`test.describe.serial()\` | Grupa testów uruchamiana sekwencyjnie |
| \`test.step()\` | Logiczny krok wewnątrz testu (lepsze raporty) |

## Hook-i

\`\`\`typescript
test.describe('Kosz zakupowy', () => {
  // Przed KAŻDYM testem
  test.beforeEach(async ({ page }) => {
    await page.goto('/cart');
  });

  // Przed WSZYSTKIMI testami (raz)
  test.beforeAll(async ({ browser }) => {
    // Setup który robimy tylko raz
  });

  // Po KAŻDYM teście
  test.afterEach(async ({ page }, testInfo) => {
    if (testInfo.status === 'failed') {
      await page.screenshot({ path: \`screenshots/\${testInfo.title}.png\` });
    }
  });

  // Po WSZYSTKICH testach (raz)
  test.afterAll(async () => {
    // Cleanup
  });
});
\`\`\`

## Kontrola wykonania

\`\`\`typescript
test.only('uruchom tylko ten test', async ({ page }) => { });
test.skip('pomiń ten test', async ({ page }) => { });
test.fixme('oznacz jako do naprawienia', async ({ page }) => { });
test.fail('ten test powinien failować', async ({ page }) => { });
// Uruchamianie: npx playwright test --grep @slow
\`\`\`

## Page fixture

\`page\` to wbudowana fixture Playwrighta - nie musisz jej tworzyć!

\`\`\`typescript
test('automatyczna page fixture', async ({ page }) => {
  // page jest gotowa do użycia!
  await page.goto('https://example.com');
  await page.click('text=More information');
});
\`\`\`

## Asercje Playwright (web-first)

### Asercje automatycznie ponawiane (auto-retry)
\`\`\`typescript
// ✅ Web-first assertions - czekają aż warunek będzie spełniony
await expect(page).toHaveTitle('Test');
await expect(page).toHaveURL(/.*dashboard/);
await expect(locator).toBeVisible();
await expect(locator).toBeHidden();
await expect(locator).toBeEnabled();
await expect(locator).toBeDisabled();
await expect(locator).toBeChecked();
await expect(locator).toHaveText('Witaj!');
await expect(locator).toContainText('Witaj');
await expect(locator).toHaveValue('email@test.com');
await expect(locator).toHaveCount(5);
await expect(locator).toHaveAttribute('href', '/about');
await expect(locator).toHaveClass('active');
await expect(locator).toHaveCSS('color', 'rgb(255, 0, 0)');
\`\`\`

### Soft assertions
\`\`\`typescript
// Kontynuuj test nawet jeśli asercja failuje
await expect.soft(page.locator('.error')).toBeHidden();
await expect.soft(page.locator('.success')).toBeVisible();
\`\`\`

## Debugowanie

### Metody debugowania
1. **\`--debug\`** - otwiera Inspector i pauzuje
2. **\`--headed\`** - uruchamia z widoczną przeglądarką
3. **\`page.pause()\`** - pauzuje test w kodzie
4. **\`console.log()\`** - logowanie wartości
5. **Trace Viewer** - nagrywanie i odtwarzanie

\`\`\`bash
# Debugowanie
npx playwright test --debug
npx playwright test --headed
PWDEBUG=1 npx playwright test
\`\`\`

## \`test.step()\` - lepsze raportowanie

\`\`\`typescript
test('złożony proces rejestracji', async ({ page }) => {
  await test.step('Otwórz stronę rejestracji', async () => {
    await page.goto('/register');
  });

  await test.step('Wypełnij formularz', async () => {
    await page.fill('#name', 'John Doe');
    await page.fill('#email', 'john@example.com');
    await page.fill('#password', 'Secure123!');
  });

  await test.step('Wyślij i zweryfikuj', async () => {
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL('/welcome');
    await expect(page.locator('.greeting')).toContainText('John');
  });
});
\`\`\``,

    codeExamples: [
      `// Kompletny przykład: Pierwszy test
import { test, expect } from '@playwright/test';

test.describe('Demo QA Site', () => {
  test.beforeEach(async ({ page }) => {
    // Nawiguj przed każdym testem
    await page.goto('https://demo.playwright.dev/todomvc');
  });

  test('powinien dodać nowe zadanie', async ({ page }) => {
    // Znajdź input
    const input = page.locator('.new-todo');
    
    // Dodaj zadanie
    await input.fill('Nauczyć się Playwrighta');
    await input.press('Enter');
    
    // Sprawdź czy zadanie jest widoczne
    const todoItem = page.locator('.todo-list li');
    await expect(todoItem).toHaveText('Nauczyć się Playwrighta');
    await expect(todoItem).toBeVisible();
    
    // Sprawdź licznik
    await expect(page.locator('.todo-count')).toContainText('1 item');
  });

  test('powinien oznaczyć zadanie jako ukończone', async ({ page }) => {
    // Dodaj zadanie
    await page.locator('.new-todo').fill('Test zakończony');
    await page.locator('.new-todo').press('Enter');
    
    // Zaznacz checkbox
    await page.locator('.todo-list li .toggle').check();
    
    // Sprawdź czy jest przekreślone
    await expect(page.locator('.todo-list li')).toHaveClass(/completed/);
  });

  test('powinien usunąć zadanie', async ({ page }) => {
    await page.locator('.new-todo').fill('Do usunięcia');
    await page.locator('.new-todo').press('Enter');
    
    // Usuń zadanie
    await page.locator('.todo-list li .destroy').click({ force: true });
    
    // Sprawdź czy lista jest pusta
    await expect(page.locator('.todo-list li')).toHaveCount(0);
  });
});`,
      `// Przykład z test.step() i soft assertions
import { test, expect } from '@playwright/test';

test('kompleksowa weryfikacja strony', async ({ page }) => {
  await test.step('Nawigacja', async () => {
    await page.goto('https://example.com');
    await expect(page).toHaveTitle(/Example/);
  });

  await test.step('Weryfikacja elementów', async () => {
    const heading = page.locator('h1');
    const paragraph = page.locator('p');
    
    // Soft assertions - nie zatrzymają testu
    await expect.soft(heading).toBeVisible();
    await expect.soft(heading).toContainText('Example');
    await expect.soft(paragraph).toBeVisible();
    await expect.soft(paragraph).toContainText('domain');
  });

  await test.step('Screenshot na koniec', async () => {
    await page.screenshot({ 
      path: 'screenshots/homepage.png',
      fullPage: true 
    });
  });
});`,
    ],

    exercises: [
      {
        id: 'ex-1.5-1',
        title: 'Napisz pierwszy test: navigate i verify title',
        description: 'Stwórz test który otwiera stronę i sprawdza jej tytuł. Użyj \`page.goto()\` i \`expect(page).toHaveTitle()\`.',
        startingCode: `import { test, expect } from '@playwright/test';

test('mój pierwszy test', async ({ page }) => {
  // TODO: Otwórz stronę i sprawdź tytuł
});`,
      },
      {
        id: 'ex-1.5-2',
        title: 'Dodaj asercje dla URL i widocznych elementów',
        description: 'Rozszerz test o sprawdzenie URL i widoczności konkretnych elementów na stronie.',
      },
      {
        id: 'ex-1.5-3',
        title: 'Użyj test.describe do grupowania testów',
        description: 'Przenieś testy do grupy i dodaj \`beforeEach\` z nawigacją.',
      },
      {
        id: 'ex-1.5-4',
        title: 'Zaimplementuj test z test.step()',
        description: 'Dodaj \`test.step()\` by podzielić test na logiczne kroki: nawigacja, interakcja, weryfikacja.',
      },
      {
        id: 'ex-1.5-5',
        title: 'Debuguj test używając --debug',
        description: 'Uruchom test z flagą \`--debug\` i użyj Playwright Inspector do przejścia krok po kroku.',
        hints: ['Uruchom: npx playwright test --debug', 'Klikaj "Step over" w Inspectorze', 'Sprawdź stan elementów w zakładce "Locators"'],
      },
    ],

    quiz: [
      {
        id: 'q1.5-1',
        question: 'Co to jest \`page\` w \`test(async ({ page }) => {...})\`?',
        options: [
          'Zmienna globalna',
          'Fixture - automatycznie dostarczany obiekt strony przez Playwright',
          'Nazwa pliku HTML',
          'Konfiguracja przeglądarki',
        ],
        correctAnswer: 1,
      },
      {
        id: 'q1.5-2',
        question: 'Jaka jest różnica między \`test()\` a \`test.describe()\`?',
        options: [
          'Nie ma różnicy',
          '\`test()\` definiuje pojedynczy test, \`test.describe()\` grupuje wiele testów razem z opcjonalnymi hookami',
          '\`test.describe()\` jest szybsze',
          '\`test()\` nie wspiera asercji',
        ],
        correctAnswer: 1,
      },
      {
        id: 'q1.5-3',
        question: 'Dlaczego testy Playwright wymagają \`async/await\`?',
        options: [
          'Nie wymagają - to opcjonalne',
          'Ponieważ wszystkie operacje przeglądarki są asynchroniczne (sieć, DOM, rendering)',
          'Dla lepszej czytelności',
          'Tylko dla zgodności z Node.js',
        ],
        correctAnswer: 1,
      },
      {
        id: 'q1.5-4',
        question: 'Co robi \`test.beforeEach()\`?',
        options: [
          'Uruchamia się raz przed wszystkimi testami',
          'Uruchamia się przed każdym testem w grupie - idealne do setupu (np. nawigacja)',
          'Uruchamia się po każdym teście',
          'Pomija test',
        ],
        correctAnswer: 1,
      },
      {
        id: 'q1.5-5',
        question: 'Kiedy użyć \`test.skip()\`?',
        options: [
          'Do pomijania testów które tymczasowo nie powinny być uruchamiane (np. znany bug, WIP)',
          'Do usuwania testów',
          'Zamiast komentowania kodu',
          'Tylko w CI/CD',
        ],
        correctAnswer: 0,
      },
      {
        id: 'q1.5-6',
        question: 'Co to jest \`test.step()\`?',
        options: [
          'Metoda do debugowania',
          'Sposób na podzielenie testu na nazwane kroki - poprawia czytelność raportów i pomaga w debugowaniu',
          'Skrót do page.step()',
          'Metoda do pomiaru wydajności',
        ],
        correctAnswer: 1,
      },
      {
        id: 'q1.5-7',
        question: 'Jaka jest różnica między \`toBeVisible()\` a zwykłym sprawdzaniem elementu?',
        options: [
          'Nie ma różnicy',
          '\`toBeVisible()\` automatycznie czeka aż element będzie widoczny (retry), zwykłe sprawdzenie może failować zanim element się pojawi',
          '\`toBeVisible()\` jest wolniejsze',
          '\`toBeVisible()\` nie wspiera await',
        ],
        correctAnswer: 1,
      },
      {
        id: 'q1.5-8',
        question: 'Co robi \`page.pause()\`?',
        options: [
          'Zatrzymuje test na zawsze',
          'Pauzuje wykonanie testu i otwiera Playwright Inspector do interaktywnego debugowania',
          'Zamyka przeglądarkę',
          'Pomija aktualny test',
        ],
        correctAnswer: 1,
      },
      {
        id: 'q1.5-9',
        question: 'Co to są soft assertions?',
        options: [
          'Asercje które nigdy nie failują',
          'Asercje które nie przerywają testu przy niepowodzeniu (\`expect.soft()\`) - test kontynuuje, a błędy są zbierane',
          'Asercje tylko dla tekstu',
          'Wolniejsze asercje',
        ],
        correctAnswer: 1,
      },
      {
        id: 'q1.5-10',
        question: 'Jak uruchomić tylko jeden test z pliku?',
        options: [
          'Nie da się',
          'Używając \`test.only()\` lub \`npx playwright test -g "nazwa testu"\`',
          'Usuwając wszystkie inne testy',
          'Zmieniając nazwę pliku',
        ],
        correctAnswer: 1,
      },
    ],

    references: [
      {
        title: 'Writing Tests',
        url: 'https://playwright.dev/docs/writing-tests',
        description: 'Oficjalny przewodnik pisania testów',
      },
      {
        title: 'Test Fixtures',
        url: 'https://playwright.dev/docs/test-fixtures',
      },
      {
        title: 'Assertions Guide',
        url: 'https://playwright.dev/docs/test-assertions',
      },
      {
        title: 'Debugging Tests',
        url: 'https://playwright.dev/docs/debug',
      },
    ],

    tipsAndTricks: [
      '💡 Zawsze używaj \`await\` z \`expect()\` - to najczęstszy błąd początkujących.',
      '💡 \`test.step()\` świetnie organizuje test i sprawia że raporty są czytelne.',
      '💡 Używaj \`test.describe.parallel()\` gdy testy w grupie są od siebie niezależne.',
      '💡 \`page.pause()\` w kodzie to jak breakpoint - zatrzymuje test dla debugowania.',
      '💡 W \`afterEach\` sprawdzaj \`testInfo.status\` - możesz robić screenshot tylko dla failed testów.',
      '🔧 \`expect.soft()\` jest super do walidacji całej strony na raz - zbierzesz wszystkie problemy zamiast poprawiać po kolei.',
    ],

    commonMistakes: [
      {
        mistake: 'Zapominanie \`await\` przed \`expect()\`',
        solution: 'Każda asercja Playwright (\`expect(page).toHaveTitle()\`, \`expect(locator).toBeVisible()\`) jest asynchroniczna i wymaga \`await\`. Bez \`await\` test przechodzi nawet gdy asercja powinna failować.',
        codeExample: `// ❌ Złe - test zawsze przechodzi!
expect(page).toHaveTitle('Zły tytuł');

// ✅ Dobre
await expect(page).toHaveTitle('Zły tytuł'); // Poprawnie failuje`,
      },
      {
        mistake: 'Używanie \`page.waitForTimeout()\` zamiast auto-waiting',
        solution: 'Nie używaj stałych timeoutów. Zaufaj auto-waitingowi Playwrighta. Jeśli element nie jest gotowy, Playwright sam poczeka.',
        codeExample: `// ❌ Złe
await page.waitForTimeout(2000);
await page.click('#button');

// ✅ Dobre
await page.click('#button'); // Sam poczeka`,
      },
      {
        mistake: 'Używanie standardowych \`expect\` zamiast Playwright expect',
        solution: 'Importuj \`expect\` z \`@playwright/test\`, nie używaj standardowego Node.js \`assert\` ani \`expect\` z Jest.',
      },
      {
        mistake: 'Brak izolacji między testami - stan z jednego testu wpływa na drugi',
        solution: 'Każdy test powinien być niezależny. Używaj \`beforeEach\` do setupu i nie polegaj na stanie z poprzedniego testu.',
      },
    ],
  },
};