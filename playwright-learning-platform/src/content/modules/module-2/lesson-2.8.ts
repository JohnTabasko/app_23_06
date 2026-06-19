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
\`\`\`

## Rozdział podręcznikowy

### Wprowadzenie

Zagadnienie **Hover, Focus, Drag & Drop** należy rozumieć nie jako pojedynczą technikę, lecz jako fragment większego systemu jakości. W profesjonalnym projekcie tester full stack porusza się pomiędzy wymaganiami biznesowymi, kodem aplikacji, interfejsem użytkownika, API, bazą danych, środowiskiem uruchomieniowym i procesem dostarczania. Ta lekcja mieści się w obszarze **podstaw automatyzacji Playwright**, a więc koncentruje się na fundamentach narzędzia, jego architekturze oraz świadomym przygotowaniu środowiska pracy.

Zakres lekcji można streścić następująco: Opanuj interakcje myszy i klawiatury: hover, focus, drag & drop, touch events.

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

test('Hover, Focus, Drag & Drop: scenariusz opisany językiem domeny', async ({ page }, testInfo) => {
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
