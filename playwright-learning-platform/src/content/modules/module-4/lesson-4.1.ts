import type { Lesson } from '../../../renderer/types';
export const lesson4_1: Lesson = {
  id: '4.1', moduleId: 4, title: 'Multiple Pages i Windows', duration: '90 min',
  description: 'Opanuj obsługę wielu kart, okien i popupów w Playwright',
  order: 1, difficulty: 'intermediate',
  tags: ['multi-page', 'popup', 'tabs', 'windows', 'cross-page', 'bringToFront'],
  content: {
    objective: `Po ukończeniu tej lekcji będziesz umiał:
- Otwierać i wykrywać nowe strony/popupy
- Przełączać się między wieloma stronami
- Obsługiwać OAuth i popup authentication
- Zarządzać cyklem życia stron (otwieranie, używanie, zamykanie)
- Komunikować się między stronami (postMessage, localStorage)`,
    theory: `# 4.1: Multiple Pages i Windows

## Wykrywanie nowych stron

\`\`\`typescript
// Metoda 1: page.waitForEvent('popup') – gdy kliknięcie otwiera nowe okno
const [popup] = await Promise.all([
  page.waitForEvent('popup'),
  page.click('a[target="_blank"]'),
]);
await popup.waitForLoadState();
await expect(popup).toHaveTitle('Nowa strona');

// Metoda 2: context.waitForEvent('page') – każda nowa strona w kontekście
const [newPage] = await Promise.all([
  context.waitForEvent('page'),
  page.click('button#open-new-tab'),
]);

// Metoda 3: context.on('page') – nasłuchiwanie ciągłe
context.on('page', async (newPage) => {
  await newPage.waitForLoadState();
  console.log('Nowa strona:', newPage.url());
});
\`\`\`

## Przełączanie między stronami

\`\`\`typescript
// bringToFront() – aktywuj konkretną stronę
await popup.bringToFront();
await expect(popup).toHaveTitle(/Popup/);

// Wróć do oryginalnej strony
await page.bringToFront();

// Wszystkie strony w kontekście
const allPages = context.pages();
console.log('Liczba stron:', allPages.length);

// Znajdź stronę po URL
const targetPage = context.pages().find(p => p.url().includes('/dashboard'));
await targetPage?.bringToFront();
\`\`\`

## Zamykanie stron

\`\`\`typescript
await popup.close();
// Sprawdź czy strona została zamknięta
expect(popup.isClosed()).toBeTruthy();

// Nasłuchuj zamknięcia
page.on('close', () => console.log('Strona zamknięta'));
\`\`\`

## OAuth/Payment popup flow

\`\`\`typescript
test('OAuth popup flow', async ({ page }) => {
  const [popup] = await Promise.all([
    page.waitForEvent('popup'),
    page.click('button:has-text("Login with Google")'),
  ]);
  await popup.waitForLoadState();
  await popup.fill('input[type="email"]', 'user@gmail.com');
  await popup.click('button:has-text("Next")');
  // Po OAuth popup sam się zamyka
  await popup.waitForEvent('close');
  // Sprawdź czy główna strona jest zalogowana
  await expect(page.locator('.user-avatar')).toBeVisible();
});
\`\`\`

## Cross-page communication

\`\`\`typescript
// localStorage – współdzielone w tym samym kontekście
await page.evaluate(() => localStorage.setItem('key', 'value'));
const [newPage] = await Promise.all([
  context.waitForEvent('page'),
  page.click('text=Open'),
]);
const value = await newPage.evaluate(() => localStorage.getItem('key'));
expect(value).toBe('value'); // ✅ współdzielone!

// postMessage – dla cross-origin
await page.evaluate(() => {
  window.open('https://other-origin.com', 'popup');
  popup.postMessage({ type: 'GREETING', data: 'hello' }, '*');
});
\`\`\`

## Page lifecycle – dobre praktyki

\`\`\`typescript
test('zarządzanie wieloma stronami', async ({ page }) => {
  const pages: Page[] = [page];
  // Otwórz 3 dodatkowe strony
  for (let i = 0; i < 3; i++) {
    const [newPage] = await Promise.all([
      page.context().waitForEvent('page'),
      page.click('text=Open link'),
    ]);
    await newPage.waitForLoadState();
    pages.push(newPage);
  }
  // Pracuj z każdą
  for (const p of pages) {
    await p.bringToFront();
    await expect(p.locator('h1')).toBeVisible();
  }
  // Cleanup
  for (const p of pages.slice(1)) {
    await p.close();
  }
  expect(page.context().pages().length).toBe(1);
});
\`\`\`

## Rozdział podręcznikowy

### Wprowadzenie

Zagadnienie **Multiple Pages i Windows** należy rozumieć nie jako pojedynczą technikę, lecz jako fragment większego systemu jakości. W profesjonalnym projekcie tester full stack porusza się pomiędzy wymaganiami biznesowymi, kodem aplikacji, interfejsem użytkownika, API, bazą danych, środowiskiem uruchomieniowym i procesem dostarczania. Ta lekcja mieści się w obszarze **automatyzacji interfejsu użytkownika i API**, a więc koncentruje się na projektowaniu wiarygodnych testów na styku przeglądarki, sieci i aplikacji.

Zakres lekcji można streścić następująco: Opanuj obsługę wielu kart, okien i popupów w Playwright.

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

test('Multiple Pages i Windows: scenariusz opisany językiem domeny', async ({ page }, testInfo) => {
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
      `import { test, expect } from '@playwright/test';
test('multi-page: OAuth popup', async ({ page }) => {
  await page.goto('https://example.com/login');
  const [popup] = await Promise.all([
    page.waitForEvent('popup'),
    page.click('text=Sign in with Google'),
  ]);
  await popup.waitForLoadState();
  expect(popup.url()).toContain('accounts.google.com');
  await popup.close();
});`,
      `test('przełączanie między stronami', async ({ page }) => {
  await page.goto('https://example.com');
  const page2 = await page.context().newPage();
  await page2.goto('https://example.com/about');
  await page.bringToFront();
  await page2.bringToFront();
  await page2.close();
  expect(page2.isClosed()).toBeTruthy();
});`,
    ],
    exercises: [
      { id: 'ex-4.1-1', title: 'Wykryj i obsłuż popup', description: 'Kliknij link target=_blank i przechwyć nową stronę.' },
      { id: 'ex-4.1-2', title: 'Przełączanie między 3 stronami', description: 'Otwórz 3 strony, przełączaj się między nimi używając bringToFront().' },
      { id: 'ex-4.1-3', title: 'OAuth popup flow', description: 'Zasymuluj przepływ OAuth: otwórz popup, wypełnij, zamknij, zweryfikuj stan.' },
      { id: 'ex-4.1-4', title: 'Cross-page localStorage', description: 'Zweryfikuj że localStorage jest współdzielone między stronami w tym samym kontekście.' },
      { id: 'ex-4.1-5', title: 'Page lifecycle management', description: 'Otwórz wiele stron, śledź je, zamknij i zweryfikuj cleanup.' },
    ],
    quiz: [
      { id: 'q4.1-1', question: 'Co robi page.waitForEvent("popup")?', options: ['Nic', 'Czeka na otwarcie nowego okna/popupu po akcji', 'Zamyka popup', 'Otwiera popup'], correctAnswer: 1 },
      { id: 'q4.1-2', question: 'Jaka jest różnica między popup a new page?', options: ['To samo', 'Popup to okno otwarte przez window.open(), newPage to każda nowa strona w kontekście', 'Popup nie istnieje', 'NewPage to tylko tab'], correctAnswer: 1 },
      { id: 'q4.1-3', question: 'Co robi bringToFront()?', options: ['Nic', 'Aktywuje stronę – ustawia ją jako aktywną kartę', 'Zamyka stronę', 'Odświeża stronę'], correctAnswer: 1 },
      { id: 'q4.1-4', question: 'Jak pobrać wszystkie strony w kontekście?', options: ['Nie da się', 'context.pages()', 'page.all()', 'browser.tabs()'], correctAnswer: 1 },
      { id: 'q4.1-5', question: 'Co się stanie z child pages gdy zamkniesz przeglądarkę?', options: ['Zostaną otwarte', 'Wszystkie strony zostaną automatycznie zamknięte', 'Przeniosą się', 'Nic'], correctAnswer: 1 },
      { id: 'q4.1-6', question: 'Jak sprawdźić czy strona została zamknięta?', options: ['Nie da się', 'page.isClosed()', 'page.closed', 'page.status'], correctAnswer: 1 },
      { id: 'q4.1-7', question: 'Jak komunikować się między stronami?', options: ['Nie da się', 'Przez localStorage (ten sam context) lub postMessage', 'Tylko przez URL', 'Przez console.log'], correctAnswer: 1 },
      { id: 'q4.1-8', question: 'Co to jest window.opener?', options: ['Nic', 'Referencja do strony która otworzyła popup', 'Nowe okno', 'Zamknięte okno'], correctAnswer: 1 },
      { id: 'q4.1-9', question: 'Jak obsłużyć OAuth popup?', options: ['Nie da się', 'waitForEvent("popup") → interakcja w popupie → waitForEvent("close")', 'Tylko przez API', 'Przez cookies'], correctAnswer: 1 },
      { id: 'q4.1-10', question: 'Jak zapobiegać memory leaks przy wielu stronach?', options: ['Nic nie robić', 'Zawsze zamykaj strony po użyciu i usuwaj referencje', 'Tylko refresh', 'Nowy browser'], correctAnswer: 1 },
    ],
    references: [
      { title: 'Multi-page Guide', url: 'https://playwright.dev/docs/pages' },
      { title: 'Page Events', url: 'https://playwright.dev/docs/api/class-page#page-event-popup' },
    ],
    tipsAndTricks: [
      '💡 Zawsze używaj Promise.all z waitForEvent + akcją otwierającą – unikniesz race conditions.',
      '💡 context.pages() zwraca wszystkie strony – użyj .find() do znalezienia konkretnej po URL.',
      '💡 localStorage jest współdzielone w tym samym kontekście – świetne do cross-page state.',
      '💡 Po OAuth/zewnętrznym popupie nasłuchuj eventu "close" – potwierdza zakończenie flow.',
    ],
    commonMistakes: [
      { mistake: 'Zapominanie o Promise.all przy waitForEvent + click', solution: 'Bez Promise.all popup może się otworzyć zanim zaczniesz nasłuchiwać.' },
      { mistake: 'Brak cleanup stron', solution: 'Zawsze zamykaj dodatkowe strony – zostawione otwarte zużywają pamięć.' },
    ],
  },
};
