import type { Lesson } from '../../../renderer/types';
export const lesson2_6: Lesson = {
  id: '2.6', moduleId: 2, title: 'Akcje podstawowe - Click, Fill, Type', duration: '90 min',
  description: 'Opanuj wszystkie aspekty klikania, wypełniania formularzy i pisania na klawiaturze',
  order: 6, difficulty: 'beginner',
  tags: ['click', 'fill', 'type', 'formularze', 'klawiatura', 'input'],
  content: {
    objective: `Po ukończeniu tej lekcji będziesz umiał:
- Używać click z wszystkimi opcjami (button, clickCount, modifiers, position, force, trial)
- Wypełniać formularze za pomocą fill(), type() i clear()
- Symulować klawiaturę z press() i skrótami klawiszowymi
- Obsługiwać różne typy pól formularzy
- Debugować problemy z akcjami`,
    theory: `# 2.6: Akcje podstawowe

## click() - pełna składnia

\`\`\`typescript
await page.locator('#btn').click({
  button: 'left',        // 'left' | 'right' | 'middle'
  clickCount: 1,         // 1, 2 (double), 3 (triple)
  delay: 0,              // ms między mousedown a mouseup
  modifiers: [],         // ['Alt', 'Control', 'Meta', 'Shift']
  position: { x: 10, y: 10 },  // punkt kliknięcia względem elementu
  force: false,          // pomiń actionability checks
  noWaitAfter: false,    // nie czekaj na nawigację
  trial: false,          // dry run - tylko sprawdź
  timeout: 30000,        // custom timeout
});
\`\`\`

## Click variants

\`\`\`typescript
await btn.dblclick();              // double click
await btn.click({ button: 'right' }); // right click (context menu)
await btn.click({ modifiers: ['Control'] }); // Ctrl+click
await btn.click({ modifiers: ['Shift'] });   // Shift+click (zaznaczanie zakresu)
\`\`\`

## fill() vs type()

| | fill() | type() |
|---|--------|--------|
| Szybkość | Natychmiast | Znak po znaku |
| Eventy | input + change na końcu | input + change per znak |
| Zastosowanie | Większość pól | Auto-complete, maski, testowanie klawiatury |
| delay | Nie dotyczy | ✅ Opóźnienie między znakami |

\`\`\`typescript
await input.fill('test@example.com');  // szybko
await input.type('test', { delay: 100 }); // wolno, znak po znaku
\`\`\`

## press() - klawiatura

\`\`\`typescript
await page.locator('input').press('Enter');
await page.locator('input').press('Tab');
await page.locator('input').press('Escape');
await page.locator('input').press('Backspace');
await page.locator('input').press('ArrowDown');
await page.locator('input').press('Control+A');  // Zaznacz wszystko
await page.locator('input').press('Meta+C');     // Kopiuj (Mac)
await page.locator('input').press('Control+V');  // Wklej
\`\`\`

## Obsługa różnych typów pól

\`\`\`typescript
// Text
await page.getByLabel('Nazwa').fill('Jan Kowalski');

// Email (walidacja)
await page.getByLabel('Email').fill('test@example.com');

// Password
await page.getByLabel('Hasło').fill('Sekret123!');

// Number
await page.getByLabel('Wiek').fill('25');

// Textarea (wielowierszowy)
await page.locator('textarea').fill('Linia 1\\nLinia 2\\nLinia 3');

// Contenteditable (rich text)
await page.locator('[contenteditable]').fill('<b>Bold</b> text');
\`\`\`

## Obsługa walidacji formularzy

\`\`\`typescript
await input.fill('');
await submitBtn.click();
// Czekaj na komunikat walidacji
await expect(page.getByText('To pole jest wymagane')).toBeVisible();

// Wypełnij poprawnie
await input.fill('poprawna@wartosc.pl');
await expect(page.getByText('To pole jest wymagane')).toBeHidden();
\`\`\`

## Auto-complete / suggestions

\`\`\`typescript
await input.type('Warsz', { delay: 100 });
// Czekaj na listę sugestii
const suggestion = page.locator('.suggestion-item').filter({ hasText: 'Warszawa' });
await suggestion.waitFor({ state: 'visible' });
await suggestion.click();
\`\`\`

## Input maski

\`\`\`typescript
// Telefon: +48 ___ ___ ___
await phoneInput.type('123456789');
// Lub przez fill z sformatowaną wartością
await phoneInput.fill('+48 123 456 789');
\`\`\`

## force - kiedy NIE używać

\`\`\`typescript
// ❌ ZŁE: force maskuje problemy
await button.click({ force: true });

// ✅ DOBRE: zrozum dlaczego element nie jest klikalny
// - Czy jest zasłonięty? Poczekaj aż overlay zniknie
// - Czy jest disabled? Poczekaj na enabled
// - Czy jeszcze nie istnieje? Poczekaj na visible
await button.click(); // Playwright sam czeka!
\`\`\`

## Debugging akcji

\`\`\`typescript
// 1. Screenshot przed akcją
await page.screenshot({ path: 'before-click.png' });

// 2. Podświetl element
await button.highlight();

// 3. Trial run
await button.click({ trial: true }); // tylko sprawdza, nie klika

// 4. Slow motion
const browser = await chromium.launch({ slowMo: 500 });
\`\`\``,
    codeExamples: [
      `test('kompleksowe wypełnienie formularza', async ({ page }) => {
  await page.goto('/register');
  await page.getByLabel('Imię').fill('Jan');
  await page.getByLabel('Nazwisko').fill('Kowalski');
  await page.getByLabel('Email').fill('jan@example.com');
  await page.getByLabel('Hasło').fill('Bezpieczne123!');
  await page.getByRole('checkbox', { name: /regulamin/i }).check();
  await page.getByRole('button', { name: /zarejestruj/i }).click();
  await expect(page).toHaveURL('/welcome');
});`,
      `test('klawiatura i skróty', async ({ page }) => {
  await page.locator('textarea').fill('Stary tekst');
  await page.locator('textarea').press('Control+A');
  await page.locator('textarea').press('Backspace');
  await page.locator('textarea').fill('Nowy tekst');
  await expect(page.locator('textarea')).toHaveValue('Nowy tekst');
});`,
    ],
    exercises: [
      { id: 'ex-2.6-1', title: 'Click z różnymi modifiers', description: 'Wykonaj click z Shift, Ctrl i Alt.' },
      { id: 'ex-2.6-2', title: 'Double click i right click', description: 'Zastosuj dblclick() do zaznaczenia i right click do menu kontekstowego.' },
      { id: 'ex-2.6-3', title: 'Fill form z 10 różnymi polami', description: 'Wypełnij formularz używając różnych typów inputów.' },
      { id: 'ex-2.6-4', title: 'Type z delay vs fill', description: 'Porównaj zachowanie type() z delay i fill().' },
      { id: 'ex-2.6-5', title: 'Auto-complete obsługa', description: 'Wpisz tekst, zaczekaj na sugestie, wybierz jedną.' },
    ],
    quiz: [
      { id: 'q2.6-1', question: 'Jaka jest główna różnica między fill() a type()?', options: ['To samo', 'fill() wstawia od razu, type() pisze znak po znaku', 'type() jest szybsze', 'fill() nie działa'], correctAnswer: 1 },
      { id: 'q2.6-2', question: 'Kiedy użyć force w click()?', options: ['Zawsze', 'W ostateczności gdy element jest trwale zasłonięty i nie da się inaczej', 'Nigdy', 'Tylko w CI'], correctAnswer: 1 },
      { id: 'q2.6-3', question: 'Co robi clickCount: 2?', options: ['Nic', 'Wykonuje double click', 'Klika 2 razy osobno', 'Błąd'], correctAnswer: 1 },
      { id: 'q2.6-4', question: 'Co robi trial option?', options: ['Nic', 'Sprawdza czy akcja jest możliwa bez wykonywania (dry run)', 'Uruchamia test', 'Zapisuje screencast'], correctAnswer: 1 },
      { id: 'q2.6-5', question: 'Jak wykonać skrót klawiszowy Ctrl+A?', options: ['Nie da się', 'press("Control+A")', 'type("Control+A")', 'keyboard("Ctrl+A")'], correctAnswer: 1 },
      { id: 'q2.6-6', question: 'Co robi noWaitAfter?', options: ['Nic', 'Nie czeka na nawigację po kliknięciu', 'Czeka dłużej', 'Wyłącza auto-waiting'], correctAnswer: 1 },
      { id: 'q2.6-7', question: 'Jaka jest różnica między clear() a fill("")?', options: ['To samo', 'clear() czyści pole i wyzwala eventy, fill("") nadpisuje pustym', 'clear() nie działa', 'fill("") jest szybsze'], correctAnswer: 1 },
      { id: 'q2.6-8', question: 'Co to jest position option w click?', options: ['Nic', 'Punkt kliknięcia {x, y} względem elementu', 'Pozycja na stronie', 'Kolejność'], correctAnswer: 1 },
      { id: 'q2.6-9', question: 'Jak wypełnić contenteditable div?', options: ['Nie da się', 'locator("[contenteditable]").fill("text")', 'Tylko type()', 'Przez JavaScript'], correctAnswer: 1 },
      { id: 'q2.6-10', question: 'Kiedy fill() wyzwala walidację?', options: ['Nigdy', 'Po blur lub submit - nie podczas wypełniania', 'Podczas wypełniania', 'Zawsze'], correctAnswer: 1 },
    ],
    references: [
      { title: 'Click API', url: 'https://playwright.dev/docs/api/class-locator#locator-click' },
      { title: 'Input Actions', url: 'https://playwright.dev/docs/input' },
    ],
    tipsAndTricks: [
      '💡 Preferuj fill() nad type() - jest szybsze i stabilniejsze.',
      '💡 press() dla klawiatury, type() dla symulacji pisania przez użytkownika.',
      '💡 Nie używaj force chyba że naprawdę musisz - maskuje prawdziwe problemy.',
      '💡 trial: true to świetny sposób na walidację czy element jest klikalny.',
    ],
    commonMistakes: [
      { mistake: 'Używanie type() zamiast fill() dla zwykłych inputów', solution: 'type() jest wolniejsze i mniej stabilne. Używaj fill() chyba że testujesz auto-complete.' },
      { mistake: 'Nadużywanie force: true', solution: 'Force omija actionability checks. Zamiast tego zrozum DLACZEGO element nie jest dostępny.' },
    ],
  },
};
