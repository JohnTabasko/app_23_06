import type { Lesson } from '../../../renderer/types';
export const lesson2_7: Lesson = {
  id: '2.7', moduleId: 2, title: 'Akcje zaawansowane - Checkboxes, Dropdowns, File Upload', duration: '90 min',
  description: 'Opanuj zaawansowane kontrolki: checkboxy, radio, selecty, file upload/download i więcej',
  order: 7, difficulty: 'beginner',
  tags: ['checkbox', 'select', 'dropdown', 'file-upload', 'download', 'custom-components'],
  content: {
    objective: `Po ukończeniu tej lekcji będziesz umiał:
- Obsługiwać checkboxy, radio buttons i toggle switches
- Pracować z native i custom select/dropdown
- Uploadować i pobierać pliki
- Testować date pickers, color pickers i slidery`,
    theory: `# 2.7: Akcje zaawansowane

## Checkbox i Radio

\`\`\`typescript
const cb = page.getByRole('checkbox', { name: 'Akceptuję regulamin' });
await cb.check();           // zaznacz
await cb.uncheck();         // odznacz
await cb.setChecked(true);  // boolean
await expect(cb).toBeChecked();

// Radio - tylko jedna opcja w grupie
const radio = page.getByRole('radio', { name: 'Opcja A' });
await radio.check();
await expect(radio).toBeChecked();
\`\`\`

## Select (native dropdown)

\`\`\`typescript
const select = page.getByRole('combobox');

// Wybierz przez value
await select.selectOption('pl');

// Wybierz przez label (tekst)
await select.selectOption({ label: 'Polska' });

// Wybierz przez index
await select.selectOption({ index: 0 });

// Multi-select
await select.selectOption(['pl', 'de', 'uk']);

// Weryfikacja
await expect(select).toHaveValue('pl');
await expect(page.locator('option:checked')).toHaveText('Polska');
\`\`\`

## Custom dropdowns (React Select, MUI...)

\`\`\`typescript
// 1. Otwórz dropdown
await page.click('.select-container');

// 2. Wpisz w wyszukiwarkę (jeśli jest)
await page.locator('.select-search').fill('Polska');

// 3. Kliknij opcję
await page.locator('.select-option').filter({ hasText: 'Polska' }).click();

// 4. Zweryfikuj
await expect(page.locator('.select-value')).toHaveText('Polska');
\`\`\`

## File Upload

\`\`\`typescript
// Pojedynczy plik
await page.getByLabel('Upload').setInputFiles('path/to/file.pdf');

// Wiele plików
await page.setInputFiles(['file1.pdf', 'file2.jpg']);

// Usuń wybrane pliki
await page.setInputFiles([]);

// Drag-and-drop upload
const dropZone = page.locator('.drop-zone');
await dropZone.dispatchEvent('dragover', { dataTransfer: { files: [] } });
\`\`\`

## File Download

\`\`\`typescript
const [download] = await Promise.all([
  page.waitForEvent('download'),
  page.click('text=Download'),
]);

console.log('Nazwa:', download.suggestedFilename());
console.log('URL:', download.url());

// Zapisz
await download.saveAs('./downloads/' + download.suggestedFilename());

// Usuń po teście
await download.delete();
\`\`\`

## Toggle switches

\`\`\`typescript
const toggle = page.locator('.toggle-switch');
await toggle.check();
await expect(toggle).toBeChecked();
await toggle.uncheck();
await expect(toggle).not.toBeChecked();
\`\`\`

## Sliders (range input)

\`\`\`typescript
const slider = page.locator('input[type="range"]');
await slider.fill('75'); // ustaw wartość
await expect(slider).toHaveValue('75');
\`\`\`

## Date/Time Pickers

\`\`\`typescript
// Native date input
await page.locator('input[type="date"]').fill('2024-12-25');

// Custom date picker - kliknij i wybierz
await page.click('.date-picker-trigger');
await page.locator('.calendar-day[data-date="25"]').click();
await expect(page.locator('.date-value')).toContainText('25');
\`\`\`

## Color Picker

\`\`\`typescript
await page.locator('input[type="color"]').fill('#ff0000');
// Lub dla custom: kliknij paletę kolorów, wybierz kolor
\`\`\`

## Accessibility

\`\`\`typescript
// Testuj nawigację klawiaturą przez formularz
await page.keyboard.press('Tab');
await page.keyboard.press('Tab');
await page.keyboard.press('Space'); // aktywacja checkbox
await page.keyboard.press('Enter'); // submit
\`\`\``,
    codeExamples: [
      `test('pełny formularz z zaawansowanymi kontrolkami', async ({ page }) => {
  // Checkbox
  await page.getByRole('checkbox', { name: /regulamin/i }).check();
  // Select
  await page.getByRole('combobox').selectOption({ label: 'Polska' });
  // File upload
  await page.setInputFiles('resume.pdf');
  // Date picker
  await page.locator('input[type="date"]').fill('2024-12-25');
  // Submit
  await page.getByRole('button', { name: /wyślij/i }).click();
  await expect(page.locator('.success')).toBeVisible();
});`,
      `test('file download', async ({ page }) => {
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.click('a[download]'),
  ]);
  expect(download.suggestedFilename()).toContain('.pdf');
  await download.saveAs('./downloads/' + download.suggestedFilename());
});`,
    ],
    exercises: [
      { id: 'ex-2.7-1', title: 'Checkbox - check/uncheck/verify', description: 'Zaznacz, odznacz i zweryfikuj stan checkboxa.' },
      { id: 'ex-2.7-2', title: 'Radio button group', description: 'Wybierz różne opcje radio i zweryfikuj, że tylko jedna jest zaznaczona.' },
      { id: 'ex-2.7-3', title: 'Select by value/label/index', description: 'Przetestuj wszystkie 3 metody wyboru opcji.' },
      { id: 'ex-2.7-4', title: 'Custom dropdown (React Select)', description: 'Obsłuż niestandardowy dropdown z wyszukiwaniem.' },
      { id: 'ex-2.7-5', title: 'Multi file upload', description: 'Uploaduj 3 pliki jednocześnie i zweryfikuj.' },
      { id: 'ex-2.7-6', title: 'File download i weryfikacja', description: 'Pobierz plik i sprawdź jego nazwę.' },
      { id: 'ex-2.7-7', title: 'Date picker', description: 'Wybierz datę z kalendarza (custom lub native).' },
    ],
    quiz: [
      { id: 'q2.7-1', question: 'Jaka jest różnica między check() a click() dla checkbox?', options: ['To samo', 'check() sprawdza aktualny stan i tylko zaznacza/odznacza, click() zawsze klika', 'click() nie działa', 'check() jest wolniejsze'], correctAnswer: 1 },
      { id: 'q2.7-2', question: 'Co robi setChecked(boolean)?', options: ['Nic', 'Ustawia stan checkboxa niezależnie od aktualnego', 'Sprawdza stan', 'Usuwa checkbox'], correctAnswer: 1 },
      { id: 'q2.7-3', question: 'Jak select option by label?', options: ['Nie da się', 'selectOption({ label: "Tekst" })', 'selectOption("Tekst")', 'Tylko value'], correctAnswer: 1 },
      { id: 'q2.7-4', question: 'Jak uploadować wiele plików?', options: ['Nie da się', 'setInputFiles(["f1", "f2"])', 'upload()', 'Tylko pojedynczo'], correctAnswer: 1 },
      { id: 'q2.7-5', question: 'Co robi setInputFiles([])?', options: ['Nic', 'Czyści wybrane pliki', 'Uploaduje pusty plik', 'Błąd'], correctAnswer: 1 },
      { id: 'q2.7-6', question: 'Jak obsłużyć download pliku?', options: ['Nie da się', 'Promise.all([page.waitForEvent("download"), click])', 'download()', 'Tylko przez URL'], correctAnswer: 1 },
      { id: 'q2.7-7', question: 'Jak zweryfikować nazwę pobranego pliku?', options: ['Nie da się', 'download.suggestedFilename()', 'download.name', 'download.path'], correctAnswer: 1 },
      { id: 'q2.7-8', question: 'Jak obsłużyć niestandardowy dropdown (np. React Select)?', options: ['Nie da się', 'Kliknij aby otworzyć, znajdź opcję, kliknij ją', 'Tylko selectOption', 'Przez XPath'], correctAnswer: 1 },
      { id: 'q2.7-9', question: 'Co robi accept attribute w file input?', options: ['Nic', 'Filtruje typy plików widoczne w dialogu wyboru', 'Akceptuje wszystkie', 'Blokuje upload'], correctAnswer: 1 },
      { id: 'q2.7-10', question: 'Jak ustawić wartość slidera (range input)?', options: ['Nie da się', 'fill("75")', 'dragTo()', 'click()'], correctAnswer: 1 },
    ],
    references: [
      { title: 'Playwright Input Actions', url: 'https://playwright.dev/docs/input' },
      { title: 'Downloads Guide', url: 'https://playwright.dev/docs/downloads' },
      { title: 'Uploads Guide', url: 'https://playwright.dev/docs/api/class-locator#locator-set-input-files' },
    ],
    tipsAndTricks: [
      '💡 check() i uncheck() są bezpieczniejsze niż click() dla checkboxów - sprawdzają aktualny stan.',
      '💡 Dla custom dropdownów: znajdź wzorzec (kliknij trigger → znajdź opcję → kliknij).',
      '💡 Zawsze używaj Promise.all z waitForEvent("download") dla downloadu.',
      '💡 setInputFiles([]) czyści wybrane pliki - przydatne do resetowania.',
    ],
    commonMistakes: [
      { mistake: 'Używanie click() zamiast check() dla checkboxów', solution: 'check() jest idempotentne - nie odznaczy zaznaczonego checkboxa. click() zawsze przełącza.' },
      { mistake: 'selectOption na custom dropdown (nie-native select)', solution: 'Custom dropdowny nie używają <select>. Trzeba je obsłużyć przez kliknięcia.' },
    ],
  },
};
