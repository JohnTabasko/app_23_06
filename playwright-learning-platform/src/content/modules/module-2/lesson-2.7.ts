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
\`\`\`

## Rozdział podręcznikowy

### Wprowadzenie

Zagadnienie **Akcje zaawansowane - Checkboxes, Dropdowns, File Upload** należy rozumieć nie jako pojedynczą technikę, lecz jako fragment większego systemu jakości. W profesjonalnym projekcie tester full stack porusza się pomiędzy wymaganiami biznesowymi, kodem aplikacji, interfejsem użytkownika, API, bazą danych, środowiskiem uruchomieniowym i procesem dostarczania. Ta lekcja mieści się w obszarze **podstaw automatyzacji Playwright**, a więc koncentruje się na fundamentach narzędzia, jego architekturze oraz świadomym przygotowaniu środowiska pracy.

Zakres lekcji można streścić następująco: Opanuj zaawansowane kontrolki: checkboxy, radio, selecty, file upload/download i więcej.

### Definicja i podstawy teoretyczne

W sensie inżynierskim omawiane zagadnienie jest sposobem ograniczania niepewności. Test nie jest jedynie skryptem, który „klika” albo „wysyła żądanie”; jest sformalizowaną hipotezą o zachowaniu systemu. Gdy hipoteza zostaje spełniona, zyskujemy uzasadnione zaufanie. Gdy zostaje obalona, otrzymujemy sygnał diagnostyczny, który powinien prowadzić do przyczyny problemu.

Dlatego każde rozwiązanie testowe powinno zawierać trzy warstwy:

1. **Warstwę intencji** – jasno sformułowane ryzyko lub wymaganie, które chcemy sprawdzić.
2. **Warstwę wykonania** – kod, dane i środowisko potrzebne do przeprowadzenia sprawdzenia.
3. **Warstwę obserwacji** – asercje, logi, raporty, zrzuty ekranu, ślady wykonania i metryki pozwalające zrozumieć wynik.

Dopiero połączenie tych trzech warstw tworzy test wartościowy. Sam kod bez intencji jest trudny w utrzymaniu; sama intencja bez obserwowalności nie pomaga w diagnozie; obserwowalność bez poprawnego scenariusza generuje szum.

### Stopniowanie złożoności

Na początku wystarcza proste sprawdzenie szczęśliwej ścieżki. Następnie należy dodać przypadki brzegowe, scenariusze negatywne i kontrolę zachowania w warunkach niepełnej dostępności zależności. W dojrzałym projekcie dochodzi jeszcze wymiar utrzymaniowy: koszt uruchomienia, stabilność w CI, czytelność raportu i zgodność z przyjętą strategią testów.

Dobry tester nie pyta wyłącznie: „czy potrafię to zautomatyzować?”. Pyta raczej: „na którym poziomie testu uzyskam najwięcej informacji przy najmniejszym koszcie utrzymania?”. Czasem odpowiedzią będzie test jednostkowy, czasem kontraktowy, czasem eksploracja manualna, a czasem pełny scenariusz end-to-end.

### Praktyczny przykład

Poniższy przykład pokazuje styl, do którego warto dążyć: nazwy opisują intencję, kroki porządkują narrację, a asercje weryfikują rezultat istotny z punktu widzenia użytkownika lub kontraktu systemu.

\`\`\`typescript
import { test, expect } from '@playwright/test';

test('Akcje zaawansowane - Checkboxes, Dropdowns, File Upload: scenariusz opisany językiem domeny', async ({ page }, testInfo) => {
  await test.step('Przygotowanie danych i kontekstu', async () => {
    testInfo.annotations.push({ type: 'risk', description: 'opis ryzyka biznesowego' });
  });

  await test.step('Wykonanie działania użytkownika', async () => {
    await page.goto('/');
  });

  await test.step('Weryfikacja rezultatu', async () => {
    await expect(page.getByRole('main')).toBeVisible();
  });
});
\`\`\`

Zwróć uwagę, że przykład nie próbuje ukryć znaczenia testu w przypadkowych helperach. Najpierw widzimy cel, potem działanie, a na końcu kryterium oceny. Taka struktura ułatwia code review i pozwala nowej osobie w zespole zrozumieć sens testu bez długiego śledzenia implementacji.

### Studium przypadku

Wyobraź sobie zespół rozwijający platformę sprzedażową. Po wdrożeniu nowej wersji aplikacji klienci zgłaszają, że część zamówień znika z widoku historii, choć płatność została pobrana. Zespół ma test end-to-end sprawdzający złożenie zamówienia, ale test kończy się na komunikacie „Dziękujemy za zakup”. Nie weryfikuje zapisu w bazie, zdarzenia wysłanego do kolejki ani spójności odpowiedzi API.

W takiej sytuacji test daje fałszywe poczucie bezpieczeństwa. Profesjonalne podejście polegałoby na rozbiciu ryzyka na kilka warstw: kontrakt API, integralność danych, zdarzenie domenowe, widoczność w interfejsie i obserwowalność przepływu. Dzięki temu awaria nie jest tajemniczym „flakiem”, lecz konkretną niezgodnością na jednym z poziomów systemu.

### Najlepsze praktyki

- Formułuj nazwy testów językiem domeny, nie językiem implementacji.
- Zaczynaj od ryzyka, a dopiero potem wybieraj narzędzie.
- Utrzymuj testy niezależne od kolejności wykonania i współdzielonego stanu.
- Zastępuj stałe opóźnienia oczekiwaniem na znaczący stan systemu.
- Dodawaj diagnostykę proporcjonalną do kosztu awarii: trace, logi, identyfikatory korelacyjne, załączniki i metryki.
- Uzgadniaj konwencje w zespole: nazewnictwo, strukturę katalogów, sposób przygotowania danych i kryteria review.

### Typowe pułapki

Najczęstszą pułapką jest utożsamienie automatyzacji z jakością. Automatyczny test może być szybki, elegancki i całkowicie bezużyteczny, jeżeli sprawdza niewłaściwe ryzyko. Drugą pułapką jest nadmierna abstrakcja: helpery i obiekty stron powinny upraszczać lekturę, a nie tworzyć labirynt zależności. Trzecią jest brak obserwowalności — test, który tylko informuje, że „coś nie działa”, nie jest narzędziem inżynierskim, lecz alarmem bez mapy.

### Powiązania z innymi zagadnieniami

Ten temat łączy się bezpośrednio z projektowaniem przypadków testowych, zarządzaniem danymi, architekturą frameworka, CI/CD oraz diagnostyką. W zależności od kontekstu może wymagać znajomości TypeScriptu, HTTP, SQL, kontenerów, kontraktów API albo narzędzi obserwowalności. Full stack tester nie musi być ekspertem od wszystkiego naraz, ale powinien rozumieć, gdzie przebiega granica odpowiedzialności każdego poziomu systemu.

### Podsumowanie

Kluczowa myśl tej lekcji jest prosta: wartościowy test to kontrolowany eksperyment. Ma cel, warunki, działanie, obserwację i wniosek. Jeżeli którykolwiek z tych elementów jest niejasny, test będzie trudny w utrzymaniu i mało pomocny przy awarii.

### Pytania kontrolne

1. Jakie ryzyko biznesowe lub techniczne jest najważniejsze w tym zagadnieniu?
2. Czy wybrany poziom testu jest najtańszym poziomem, który daje wiarygodną informację?
3. Jakie dane testowe są potrzebne i jak zostaną posprzątane?
4. Co zobaczy osoba analizująca awarię w CI?
5. Jak ten temat łączy się z API, bazą danych, infrastrukturą albo obserwowalnością?
`,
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
