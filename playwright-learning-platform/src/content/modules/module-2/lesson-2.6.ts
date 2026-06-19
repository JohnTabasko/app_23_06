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
// - Czy jest disabłęd? Poczekaj na enabłęd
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
\`\`\`

## Rozdział podręcznikowy

### Wprowadzenie

Zagadnienie **Akcje podstawowe - Click, Fill, Type** należy rozumieć nie jako pojedynczą technikę, lecz jako fragment większego systemu jakości. W profesjonalnym projekcie tester full stack porusza się pomiędzy wymaganiami biznesowymi, kodem aplikacji, interfejsem użytkownika, API, bazą danych, środowiskiem uruchomieniowym i procesem dostarczania. Ta lekcja mieści się w obszarze **podstaw automatyzacji Playwright**, a więc koncentruje się na fundamentach narzędzia, jego architekturze oraz świadomym przygotowaniu środowiska pracy.

Zakres lekcji można streścić następująco: Opanuj wszystkie aspekty klikania, wypełniania formularzy i pisania na klawiaturze.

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

test('Akcje podstawowe - Click, Fill, Type: scenariusz opisany językiem domeny', async ({ page }, testInfo) => {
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
