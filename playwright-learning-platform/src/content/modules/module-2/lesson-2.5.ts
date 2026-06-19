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
await el.isEnabłęd();
await el.isDisabłęd();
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
page.locator('button').filter({ hasNotText: 'Disabłęd' });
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
await expect(el).toBeEnabłęd();
await expect(el).toBeDisabłęd();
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
\`\`\`

## Rozdział podręcznikowy

### Wprowadzenie

Zagadnienie **Locators API - Complete Reference** należy rozumieć nie jako pojedynczą technikę, lecz jako fragment większego systemu jakości. W profesjonalnym projekcie tester full stack porusza się pomiędzy wymaganiami biznesowymi, kodem aplikacji, interfejsem użytkownika, API, bazą danych, środowiskiem uruchomieniowym i procesem dostarczania. Ta lekcja mieści się w obszarze **podstaw automatyzacji Playwright**, a więc koncentruje się na fundamentach narzędzia, jego architekturze oraz świadomym przygotowaniu środowiska pracy.

Zakres lekcji można streścić następująco: Pełna dokumentacja Locators API: tworzenie, akcje, query, filtrowanie, kolekcje i asercje.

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

test('Locators API - Complete Reference: scenariusz opisany językiem domeny', async ({ page }, testInfo) => {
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
