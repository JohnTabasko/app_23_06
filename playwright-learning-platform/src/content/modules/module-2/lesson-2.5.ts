import type { Lesson } from '../../../renderer/types';
export const lesson2_5: Lesson = {
  id: '2.5', moduleId: 2, title: 'Locators API - Complete Reference', duration: '120 min',
  description: 'Pełna dokumentacja Locators API: tworzenie, akcje, query, filtrowanie, kolekcje i asercje',
  order: 5, difficulty: 'beginner',
  tags: ['locators', 'API', 'actions', 'filtering', 'assertions', 'collections'],
  content: {
    objective: `Po ukończeniu tej lekcji będziesz umiał:
- Tworzyć lokatory wszystkimi metodami (getByRole, getByText, locator)
- Wykonywać wszystkie typy akcji na lokatorach
- Filtrować i łączyć lokatory
- Pracować z kolekcjami elementów (all, nth, count)
- Używać wszystkich asercji dla lokatorów`,
    theory: `# 2.5: Locators API

## Locator vs ElementHandle

| Locator | ElementHandle |
|---------|---------------|
| Lazy evaluation | Od razu szuka elementu |
| Auto-retry (auto-wait) | Brak retry |
| Strict mode | Brak strict mode |
| **Zawsze preferuj Locator!** | Przestarzałe |

## Tworzenie lokatorów

\`\`\`typescript
page.locator('button');                    // CSS/XPath
page.getByRole('button', { name: 'OK' });  // ARIA role
page.getByText('Submit');                  // Tekst
page.getByLabel('Email');                  // <label>
page.getByPlaceholder('Enter email');      // placeholder
page.getByAltText('Logo');                 // alt text
page.getByTitle('More info');              // title atrybut
page.getByTestId('submit-btn');            // data-testid
page.frameLocator('#iframe');              // iframe
\`\`\`

## Locator Actions

\`\`\`typescript
const btn = page.locator('button');

// Click
await btn.click({ button: 'right', clickCount: 2, modifiers: ['Shift'], position: { x: 10, y: 10 }, force: false, trial: false, noWaitAfter: false, timeout: 5000 });
await btn.dblclick();                      // double click

// Form
await btn.fill('text');                    // fill input (szybkie)
await btn.type('text', { delay: 100 });    // type char by char
await btn.clear();                         // wyczyść input
await btn.check();                         // zaznacz checkbox
await btn.uncheck();                       // odznacz
await btn.setChecked(true);               // boolean
await btn.selectOption('value');           // wybierz z select
await btn.selectOption(['v1', 'v2']);      // multi-select
await btn.setInputFiles('file.pdf');       // upload pliku

// Mouse/Keyboard
await btn.hover({ force: false, position: { x: 5, y: 5 } });
await btn.focus();
await btn.blur();
await btn.press('Enter');
await btn.press('Control+A');

// Mobile
await btn.tap();                           // mobile tap
await btn.dragTo(target);                  // drag & drop
\`\`\`

## Locator Queries

\`\`\`typescript
const el = page.locator('.item');
await el.textContent();       // pełny tekst
await el.innerText();         // widoczny tekst
await el.innerHTML();         // HTML wewnątrz
await el.getAttribute('href');
await el.inputValue();        // value z input
await el.isVisible();         // auto-wait!
await el.isHidden();
await el.isEnabled();
await el.isDisabled();
await el.isEditable();
await el.isChecked();
await el.count();             // liczba elementów
await el.boundingBox();       // { x, y, width, height }
await el.screenshot({ path: 'el.png' });
\`\`\`

## Filtering & Chaining

\`\`\`typescript
page.locator('tr').filter({ hasText: 'Kowalski' });
page.locator('button').filter({ has: page.locator('.icon') });
page.locator('button').filter({ hasNotText: 'Disabled' });
page.locator('li').first();   // pierwszy
page.locator('li').last();    // ostatni
page.locator('li').nth(2);    // indeks 0-based

// Union (LUB)
page.getByTestId('submit').or(page.getByRole('button', { name: 'Submit' }));

// Sub-locator
const form = page.locator('form');
const email = form.locator('input[name="email"]');
\`\`\`

## Element Collections

\`\`\`typescript
const items = page.locator('.todo-item');

// Iteracja
const count = await items.count();
for (let i = 0; i < count; i++) {
  console.log(await items.nth(i).textContent());
}

// .all() - pobierz wszystkie
const allItems = await items.all();
for (const item of allItems) {
  await expect(item).toBeVisible();
}
\`\`\`

## Locator Assertions

\`\`\`typescript
const el = page.locator('.message');
await expect(el).toBeVisible();
await expect(el).toBeHidden();
await expect(el).toBeEnabled();
await expect(el).toBeDisabled();
await expect(el).toBeEditable();
await expect(el).toBeChecked();
await expect(el).toHaveText('Witaj!');
await expect(el).toContainText('Witaj');
await expect(el).toHaveValue('test@example.com');
await expect(el).toHaveAttribute('href', '/about');
await expect(el).toHaveClass('active');
await expect(el).toHaveCount(5);
await expect(el).toHaveCSS('color', 'rgb(255, 0, 0)');
await expect(el).toHaveId('main');
await expect(el).toHaveJSProperty('checked', true);
await expect(el).toHaveScreenshot('element.png');
\`\`\`

## Wait states

\`\`\`typescript
const el = page.locator('.dynamic');
await el.waitFor({ state: 'visible' });
await el.waitFor({ state: 'hidden' });
await el.waitFor({ state: 'attached' });
await el.waitFor({ state: 'detached' });
\`\`\``,
    codeExamples: [
      `test('locators - akcje, query i asercje', async ({ page }) => {
  await page.goto('https://demo.playwright.dev/todomvc');
  const input = page.getByPlaceholder('What needs to be done?');
  await input.fill('Zadanie 1');
  await input.press('Enter');
  const items = page.locator('.todo-list li');
  await expect(items).toHaveCount(1);
  await expect(items.first()).toHaveText('Zadanie 1');
  await items.first().locator('.toggle').check();
  await expect(items.first()).toHaveClass(/completed/);
});`,
      `// Praca z kolekcjami i filtrowaniem
test('filtrowanie kolekcji', async ({ page }) => {
  const rows = page.locator('table tr');
  console.log('Liczba wierszy:', await rows.count());
  const kowalskiRow = rows.filter({ hasText: 'Kowalski' });
  await expect(kowalskiRow).toBeVisible();
  const allRows = await rows.all();
  for (const row of allRows) {
    await expect(row).toBeVisible();
  }
});`,
    ],
    exercises: [
      { id: 'ex-2.5-1', title: 'Lokatory wszystkimi metodami', description: 'Dla jednego elementu stwórz lokator używając wszystkich getBy* metod.' },
      { id: 'ex-2.5-2', title: 'Chain multiple filters', description: 'Połącz filter(), has() i nth() dla precyzyjnej selekcji wiersza tabeli.' },
      { id: 'ex-2.5-3', title: 'Kolekcja - iterate i assert', description: 'Użyj .all() i .count() do iteracji po wszystkich elementach listy.' },
      { id: 'ex-2.5-4', title: 'Screenshot elementu', description: 'Zrób screenshot pojedynczego elementu używając locator.screenshot().' },
      { id: 'ex-2.5-5', title: 'Drag and drop', description: 'Użyj dragTo() do przeciągnięcia elementu z jednego miejsca na drugie.' },
    ],
    quiz: [
      { id: 'q2.5-1', question: 'Czym różni się locator od ElementHandle?', options: ['To samo', 'Locator ma lazy evaluation i auto-retry, ElementHandle nie', 'ElementHandle jest nowszy', 'Locator nie istnieje'], correctAnswer: 1 },
      { id: 'q2.5-2', question: 'Co to jest lazy evaluation?', options: ['Nic', 'Locator nie szuka elementu od razu - szuka go dopiero przy akcji', 'Wolne wykonanie', 'Błąd'], correctAnswer: 1 },
      { id: 'q2.5-3', question: 'Kiedy strict mode rzuca błąd?', options: ['Nigdy', 'Gdy selektor pasuje do wielu elementów', 'Zawsze', 'Tylko w CI'], correctAnswer: 1 },
      { id: 'q2.5-4', question: 'Co robi locator.all()?', options: ['Nic', 'Zwraca tablicę wszystkich pasujących elementów', 'Usuwa elementy', 'Liczy elementy'], correctAnswer: 1 },
      { id: 'q2.5-5', question: 'Jaka jest różnica między textContent() a innerText()?', options: ['To samo', 'textContent zwraca cały tekst z DOM, innerText tylko widoczny (uwzględnia CSS)', 'innerText jest szybszy', 'textContent nie działa'], correctAnswer: 1 },
      { id: 'q2.5-6', question: 'Co to jest frameLocator?', options: ['Nic', 'Tworzy lokator dla elementów wewnątrz iframe', 'Lokator dla ramek obrazka', 'Usuwa iframe'], correctAnswer: 1 },
      { id: 'q2.5-7', question: 'Jak iterować przez kolekcję elementów?', options: ['Nie da się', 'Przez for + .nth(i) lub for..of + .all()', 'Tylko .forEach', 'Przez while'], correctAnswer: 1 },
      { id: 'q2.5-8', question: 'Co robi filter({ has: locator })?', options: ['Nic', 'Zwraca elementy które zawierają dany pod-lokator', 'Dodaje elementy', 'Usuwa wszystkie'], correctAnswer: 1 },
      { id: 'q2.5-9', question: 'Co robi highlight()?', options: ['Nic', 'Podświetla element w przeglądarce (debugowanie)', 'Usuwa element', 'Zmienia kolor'], correctAnswer: 1 },
      { id: 'q2.5-10', question: 'Jaka jest różnica między fill() a type()?', options: ['To samo', 'fill() wstawia tekst od razu, type() wpisuje znak po znaku (symulacja klawiatury)', 'type() jest szybsze', 'fill() nie działa'], correctAnswer: 1 },
      { id: 'q2.5-11', question: 'Co to jest trial option?', options: ['Nic', 'Dry run - sprawdza czy akcja byłaby możliwa bez jej wykonywania', 'Test produkcyjny', 'Nowy test'], correctAnswer: 1 },
      { id: 'q2.5-12', question: 'Kiedy użyć noWaitAfter?', options: ['Zawsze', 'Gdy nie chcesz czekać na nawigację po kliknięciu', 'Nigdy', 'Tylko w API'], correctAnswer: 1 },
      { id: 'q2.5-13', question: 'Co robi setChecked()?', options: ['Nic', 'Ustawia stan checkboxa (true/false)', 'Sprawdza stan', 'Usuwa checkbox'], correctAnswer: 1 },
      { id: 'q2.5-14', question: 'Jak uploadować wiele plików?', options: ['Nie da się', 'setInputFiles(["f1.pdf", "f2.pdf"])', 'fetch()', 'Tylko jeden'], correctAnswer: 1 },
      { id: 'q2.5-15', question: 'Co robi dispatchEvent()?', options: ['Nic', 'Wysyła niestandardowe zdarzenie DOM na element', 'Usuwa event', 'Blokuje eventy'], correctAnswer: 1 },
    ],
    references: [
      { title: 'Locators API', url: 'https://playwright.dev/docs/api/class-locator' },
      { title: 'Locators Guide', url: 'https://playwright.dev/docs/locators' },
    ],
    tipsAndTricks: [
      '💡 Zawsze używaj Locator zamiast ElementHandle - to nowoczesne API z auto-retry.',
      '💡 .all() jest świetne do iteracji, ale .nth(i) jest bardziej wydajne dla dużych kolekcji.',
      '💡 fill() vs type(): fill() jest szybsze, type() symuluje prawdziwe pisanie.',
      '💡 boundingBox() przydaje się do testowania layoutu i pozycjonowania.',
    ],
    commonMistakes: [
      { mistake: 'Używanie ElementHandle zamiast Locator', solution: 'Locator ma wbudowany auto-retry. ElementHandle to stary interfejs.' },
    ],
  },
};
