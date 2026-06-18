import type { Lesson } from '../../../renderer/types';
export const lesson2_8: Lesson = {
  id: '2.8', moduleId: 2, title: 'Hover, Focus, Drag & Drop', duration: '75 min',
  description: 'Opanuj interakcje myszy i klawiatury: hover, focus, drag & drop, touch events',
  order: 8, difficulty: 'beginner',
  tags: ['hover', 'focus', 'drag-drop', 'klawiatura', 'touch', 'accessibility'],
  content: {
    objective: `Po ukończeniu tej lekcji będziesz umiał:
- Testować efekty hover (tooltipy, menu, podglądy)
- Zarządzać focusem i testować nawigację klawiaturą
- Implementować drag & drop operacje
- Testować touch gestures na mobile`,
    theory: `# 2.8: Hover, Focus, Drag & Drop

## Hover action

\`\`\`typescript
await element.hover({
  force: false,
  position: { x: 5, y: 5 },
  timeout: 5000,
  trial: false,
  noWaitAfter: false,
});

// Typowe zastosowania
await menu.hover();          // otwórz podmenu
await icon.hover();          // pokaż tooltip
await image.hover();         // efekt zoom
await chart.hover();         // pokaż dane wykresu
\`\`\`

## Hover scenarios

\`\`\`typescript
// Tooltip
await page.locator('.info-icon').hover();
await expect(page.locator('.tooltip')).toBeVisible();

// Dropdown menu na hover
await page.locator('.menu-trigger').hover();
await page.locator('.submenu-item').click();

// Hover + weryfikacja efektów wizualnych
await element.hover();
await expect(element).toHaveCSS('background-color', 'rgb(0, 0, 255)');
\`\`\`

## Focus management

\`\`\`typescript
await input.focus();
await expect(input).toBeFocused();

await input.blur(); // usuń focus
await expect(input).not.toBeFocused();
\`\`\`

## Keyboard navigation

\`\`\`typescript
// Tab przez formularz
await page.keyboard.press('Tab');
await page.keyboard.press('Tab');
await page.keyboard.press('Shift+Tab'); // wstecz

// Enter / Space do aktywacji
await page.keyboard.press('Enter');
await page.keyboard.press('Space');

// Escape do zamykania
await page.keyboard.press('Escape');

// Arrow keys
await page.keyboard.press('ArrowDown');
await page.keyboard.press('ArrowUp');
\`\`\`

## Focus trap testing

\`\`\`typescript
// W modalu - Tab powinien krążyć wewnątrz
await page.keyboard.press('Tab'); // pierwszy element
await page.keyboard.press('Tab'); // drugi
await page.keyboard.press('Tab'); // trzeci
await page.keyboard.press('Tab'); // z powrotem do pierwszego!
\`\`\`

## Drag & Drop

\`\`\`typescript
const source = page.locator('.draggable-item');
const target = page.locator('.drop-zone');

// Podstawowy drag & drop
await source.dragTo(target);

// Z opcjami
await source.dragTo(target, {
  force: false,
  noWaitAfter: false,
  sourcePosition: { x: 10, y: 10 },
  targetPosition: { x: 10, y: 10 },
  timeout: 5000,
  trial: false,
});
\`\`\`

## Sortowanie listy (drag & drop)

\`\`\`typescript
const items = page.locator('.sortable-item');
await items.nth(0).dragTo(items.nth(3)); // przenieś 1. na 4. pozycję

// Weryfikacja nowego porządku
const texts = await items.allTextContents();
expect(texts).toEqual(['Drugi', 'Trzeci', 'Czwarty', 'Pierwszy']);
\`\`\`

## Touch events (mobile)

\`\`\`typescript
// Tap (odpowiednik click na mobile)
await element.tap();

// Swipe (przesunięcie)
await page.touchscreen.tap(100, 200);

// Długie przytrzymanie
await element.tap({ position: { x: 50, y: 50 } });
// Symulacja: dispatchEvent z touchstart + timeout + touchend
\`\`\`

## Kompleksowe interakcje

\`\`\`typescript
// Hover → sprawdź tooltip → kliknij
await element.hover();
await expect(page.locator('.tooltip')).toContainText('Info');
await element.click();

// Focus → type → blur
await input.focus();
await input.type('test');
await input.blur();
await expect(page.locator('.validation')).toBeVisible();
\`\`\`

## Accessibility testing

\`\`\`typescript
// Sprawdź focus-visible
await page.keyboard.press('Tab');
await expect(element).toHaveCSS('outline-style', 'solid');

// Sprawdź ARIA attributes
await expect(element).toHaveAttribute('aria-expanded', 'true');
await expect(element).toHaveAttribute('role', 'button');
\`\`\``,
    codeExamples: [
      `test('hover, focus i drag-drop', async ({ page }) => {
  // Hover - sprawdź tooltip
  await page.locator('.help-icon').hover();
  await expect(page.locator('.tooltip')).toBeVisible();
  // Focus - sprawdź outline
  await page.locator('input').focus();
  await expect(page.locator('input')).toBeFocused();
  // Drag & drop - przesuń element
  await page.locator('.item-1').dragTo(page.locator('.drop-zone'));
  await expect(page.locator('.drop-zone .item-1')).toBeVisible();
});`,
      `// Keyboard navigation test
test('nawigacja klawiaturą', async ({ page }) => {
  await page.keyboard.press('Tab');
  await expect(page.locator('input[name="email"]')).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.locator('input[name="password"]')).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('.error')).toBeVisible();
});`,
    ],
    exercises: [
      { id: 'ex-2.8-1', title: 'Hover i tooltip', description: 'Najedź na element i zweryfikuj pojawienie się tooltipa.' },
      { id: 'ex-2.8-2', title: 'Dropdown na hover', description: 'Otwórz menu przez hover, kliknij podopcję.' },
      { id: 'ex-2.8-3', title: 'Focus i tab order', description: 'Sprawdź kolejność focusu (Tab) przez formularz.' },
      { id: 'ex-2.8-4', title: 'Drag & drop sortowanie', description: 'Przeciągnij element listy na nową pozycję.' },
      { id: 'ex-2.8-5', title: 'Focus trap w modalu', description: 'Sprawdź że Tab krąży wewnątrz otwartego modala.' },
    ],
    quiz: [
      { id: 'q2.8-1', question: 'Co robi hover()?', options: ['Nic', 'Symuluje najechanie myszą na element', 'Klika element', 'Usuwa element'], correctAnswer: 1 },
      { id: 'q2.8-2', question: 'Jaka jest różnica między focus() a click()?', options: ['To samo', 'focus() tylko ustawia focus bez klikania, click() klika', 'focus() klika', 'click() nie działa'], correctAnswer: 1 },
      { id: 'q2.8-3', question: 'Co to jest blur()?', options: ['Nic', 'Usuwa focus z elementu', 'Dodaje focus', 'Rozmywa obraz'], correctAnswer: 1 },
      { id: 'q2.8-4', question: 'Jak działa dragTo()?', options: ['Nie działa', 'Przeciąga element źródłowy na element docelowy', 'Usuwa element', 'Kopiuje element'], correctAnswer: 1 },
      { id: 'q2.8-5', question: 'Co to jest focus trap?', options: ['Nic', 'Wzorzec UI gdzie Tab krąży wewnątrz komponentu (np. modal)', 'Pułapka na myszy', 'Błąd'], correctAnswer: 1 },
      { id: 'q2.8-6', question: 'Jak zweryfikować tooltip po hover?', options: ['Nie da się', 'hover() → expect(tooltip).toBeVisible()', 'click()', 'Tylko przez screenshot'], correctAnswer: 1 },
      { id: 'q2.8-7', question: 'Jaka jest różnica między touch a mouse events?', options: ['To samo', 'Touch nie ma hover, używa tap zamiast click, ma swipe i multi-touch', 'Touch jest szybszy', 'Mouse nie działa na mobile'], correctAnswer: 1 },
      { id: 'q2.8-8', question: 'Co robi force w hover()?', options: ['Nic', 'Pomija actionability checks (jak w click)', 'Przyspiesza hover', 'Wyłącza hover'], correctAnswer: 1 },
      { id: 'q2.8-9', question: 'Jak testować nawigację klawiaturą?', options: ['Nie da się', 'Używając page.keyboard.press("Tab") i sprawdzając focus', 'Tylko przez XPath', 'Przez click()'], correctAnswer: 1 },
      { id: 'q2.8-10', question: 'Co to jest swipe gesture?', options: ['Nic', 'Przesunięcie palcem po ekranie (mobile)', 'Kliknięcie', 'Zoom'], correctAnswer: 1 },
    ],
    references: [
      { title: 'Playwright Mouse Actions', url: 'https://playwright.dev/docs/api/class-mouse' },
      { title: 'Keyboard API', url: 'https://playwright.dev/docs/api/class-keyboard' },
    ],
    tipsAndTricks: [
      '💡 hover() + expect() to standardowy pattern do testowania tooltipów.',
      '💡 dragTo() działa świetnie z natywnym HTML5 drag & drop i popularnymi bibliotekami.',
      '💡 page.keyboard.press("Tab") to podstawa testowania dostępności klawiaturowej.',
      '💡 focus trap testing pomaga wykryć problemy z dostępnością modali.',
    ],
    commonMistakes: [
      { mistake: 'Zapominanie o weryfikacji po hover', solution: 'Zawsze sprawdź efekt hover (tooltip, podmenu, zmiana stylu) asercją.' },
      { mistake: 'dragTo() na niestandardowych implementacjach drag & drop', solution: 'dragTo() wspiera HTML5 DnD i popularne biblioteki. Dla custom implementacji może być potrzebne dispatchEvent().' },
    ],
  },
};
