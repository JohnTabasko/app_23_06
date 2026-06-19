import type { Lesson } from '../../../renderer/types';

export const lesson2_2: Lesson = {
  id: '2.2', moduleId: 2, title: 'Nawigacja - Complete Guide', duration: '75 min',
  description: 'Opanuj page.goto(), waitUntil strategie, nawigację SPA i obsługę błędów',
  order: 2, difficulty: 'beginner',
  tags: ['nawigacja', 'goto', 'waitUntil', 'SPA', 'url', 'error-handling'],
  content: {
    objective: `Po ukończeniu tej lekcji będziesz umiał:
- Używać page.goto() z wszystkimi opcjami waitUntil
- Obsługiwać różne metody nawigacji (reload, goBack, goForward)
- Nawigować w SPA (client-side routing)
- Obsługiwać błędy nawigacji (timeout, SSL, 404)
- Optymalizować nawigację przez blokowanie zasobów`,
    theory: `# 2.2: Nawigacja

## page.goto() - pełna składnia

\`\`\`typescript
const response = await page.goto(url, {
  waitUntil: 'load',        // 'load' | 'domcontentloaded' | 'networkidle' | 'commit'
  timeout: 30000,           // max czas nawigacji
  referer: 'https://google.com',
});
\`\`\`

## waitUntil - 4 strategie

| Opcja | Czeka na | Kiedy użyć |
|-------|----------|------------|
| **load** | window.onload (wszystkie zasoby) | Tradycyjne strony |
| **domcontentloaded** | DOM gotowy, zasoby mogą się ładować | Szybkie testy struktury |
| **networkidle** | Brak requestów przez 500ms | SPA, dynamic content |
| **commit** | Odebrano odpowiedź sieciową | Najszybsza opcja |

\`\`\`typescript
// SPA - potrzebuje networkidle
await page.goto('https://react-app.com', { waitUntil: 'networkidle' });

// Szybki test - tylko DOM
await page.goto('https://example.com', { waitUntil: 'domcontentloaded' });
\`\`\`

## Metody nawigacji

\`\`\`typescript
await page.goto('/dashboard');          // podstawowa
await page.reload();                     // F5 / Ctrl+R
await page.goBack();                     // przycisk Wstecz
await page.goForward();                  // przycisk Dalej
await page.goto('/login', {              // POST nawigacja
  method: 'POST',
  postData: 'user=admin&pass=secret',
  headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
});
\`\`\`

## SPA nawigacja (React Router, Vue Router)

\`\`\`typescript
// SPA - kliknięcie linku nie przeładowuje strony
await page.click('a[href="/products"]');
// Czekaj na zmianę URL zamiast page.goto()
await page.waitForURL('**/products');
// Lub czekaj na konkretny element nowej "strony"
await expect(page.locator('.product-list')).toBeVisible();
\`\`\`

## baseURL - uproszczenie nawigacji

\`\`\`typescript
// playwright.config.ts
use: { baseURL: 'https://myapp.com' },

// W testach - tylko ścieżka!
await page.goto('/login');    // → https://myapp.com/login
await page.goto('/products'); // → https://myapp.com/products
\`\`\`

## Obsługa błędów nawigacji

\`\`\`typescript
// Timeout - strona ładuje się za długo
try {
  await page.goto('https://slow-site.com', { timeout: 5000 });
} catch (err) {
  console.log('Timeout - strona nie załadowała się w 5s');
}

// SSL errors
const context = await browser.newContext({ ignoreHTTPSErrors: true });

// Sprawdź status po nawigacji
const response = await page.goto('/page');
console.log('Status:', response?.status()); // 200, 404, 500...
\`\`\`

## Performance - blokowanie zasobów

\`\`\`typescript
// Zablokuj niepotrzebne zasoby dla szybszej nawigacji
await page.route('**/*.{png,jpg,jpeg,gif,css,font}', route => route.abort());

// Tylko dla konkretnych domen
await page.route('**/google-analytics.com/**', route => route.abort());
await page.route('**/googletagmanager.com/**', route => route.abort());
\`\`\`

## Retry strategy

\`\`\`typescript
async function navigateWithRetry(page: Page, url: string, retries = 3) {
  for (let i = 0; i < retries; i++) {
    try {
      await page.goto(url, { timeout: 30000 });
      return;
    } catch (err) {
      if (i === retries - 1) throw err;
      console.log(\`Retry \${i + 1}...\`);
    }
  }
}
\`\`\`

## Rozdział podręcznikowy

### Wprowadzenie

Zagadnienie **Nawigacja - Complete Guide** należy rozumieć nie jako pojedynczą technikę, lecz jako fragment większego systemu jakości. W profesjonalnym projekcie tester full stack porusza się pomiędzy wymaganiami biznesowymi, kodem aplikacji, interfejsem użytkownika, API, bazą danych, środowiskiem uruchomieniowym i procesem dostarczania. Ta lekcja mieści się w obszarze **podstaw automatyzacji Playwright**, a więc koncentruje się na fundamentach narzędzia, jego architekturze oraz świadomym przygotowaniu środowiska pracy.

Zakres lekcji można streścić następująco: Opanuj page.goto(), waitUntil strategie, nawigację SPA i obsługę błędów.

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

test('Nawigacja - Complete Guide: scenariusz opisany językiem domeny', async ({ page }, testInfo) => {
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
test('nawigacja SPA z networkidle', async ({ page }) => {
  await page.goto('https://demo.playwright.dev/todomvc', { waitUntil: 'networkidle' });
  await expect(page.locator('.new-todo')).toBeVisible();
  // SPA - kliknięcie filtra
  await page.click('text=Active');
  await page.waitForURL('**/#/active');
  await expect(page.locator('.todo-list li')).toHaveCount(0);
});`,
      `// Nawigacja z retry i obsługą błędów
test('odporna nawigacja', async ({ page }) => {
  const response = await page.goto('/dashboard', { waitUntil: 'domcontentloaded' });
  expect(response?.status()).toBe(200);
  await page.goBack();
  await expect(page).toHaveURL('/');
});`,
    ],
    exercises: [
      { id: 'ex-2.2-1', title: 'Porównaj 4 strategie waitUntil', description: 'Zmierz czasy nawigacji dla load, domcontentloaded, networkidle i commit.' },
      { id: 'ex-2.2-2', title: 'Nawigacja z POST data', description: 'Użyj page.goto() z method: POST i zweryfikuj przekierowanie.' },
      { id: 'ex-2.2-3', title: 'Retry dla failed navigation', description: 'Zaimplementuj funkcję navigateWithRetry.' },
      { id: 'ex-2.2-4', title: 'SPA routing test', description: 'Przetestuj nawigację w SPA przez kliknięcia i waitForURL.' },
      { id: 'ex-2.2-5', title: 'Blokowanie zasobów dla szybszych testów', description: 'Zablokuj obrazy i CSS, zmierz różnicę w czasie nawigacji.' },
    ],
    quiz: [
      { id: 'q2.2-1', question: 'Jaka jest różnica między load a networkidle?', options: ['To samo', 'load czeka na window.onload, networkidle czeka na brak requestów przez 500ms', 'load jest szybsze', 'networkidle nie działa'], correctAnswer: 1 },
      { id: 'q2.2-2', question: 'Co zwraca page.goto()?', options: ['Nic', 'Response object (lub null)', 'String', 'Boolean'], correctAnswer: 1 },
      { id: 'q2.2-3', question: 'Co to jest commit w waitUntil?', options: ['Git commit', 'Otrzymano odpowiedź sieciową - najszybsza opcja', 'Pełne załadowanie', 'Błąd'], correctAnswer: 1 },
      { id: 'q2.2-4', question: 'Jak nawigować z POST data?', options: ['Nie da się', 'page.goto(url, { method: "POST", postData })', 'Tylko przez formularz', 'Przez AJAX'], correctAnswer: 1 },
      { id: 'q2.2-5', question: 'Kiedy użyć networkidle dla SPA?', options: ['Nigdy', 'Gdy treść ładuje się dynamicznie przez AJAX po załadowaniu strony', 'Zawsze', 'Tylko dla SSR'], correctAnswer: 1 },
      { id: 'q2.2-6', question: 'Co robi page.reload()?', options: ['Zamyka stronę', 'Odświeża stronę (jak F5)', 'Cofa nawigację', 'Nic'], correctAnswer: 1 },
      { id: 'q2.2-7', question: 'Jaka jest różnica między page.goBack() a browser back?', options: ['Brak różnicy', 'goBack() to programowy odpowiednik przycisku Wstecz w przeglądarce', 'goBack() działa szybciej', 'goBack() nie działa w headless'], correctAnswer: 1 },
      { id: 'q2.2-8', question: 'Co to jest baseURL?', options: ['Nic', 'Bazowy URL dodawany do ścieżek względnych w page.goto()', 'URL API', 'Strona startowa'], correctAnswer: 1 },
      { id: 'q2.2-9', question: 'Jak obsłużyć SSL errors?', options: ['Nie da się', 'ignoreHTTPSErrors: true w context options', 'Tylko certyfikat', 'Wyłącz HTTPS'], correctAnswer: 1 },
      { id: 'q2.2-10', question: 'Jak sprawdzić response status po nawigacji?', options: ['Nie da się', 'const resp = await page.goto(url); resp?.status()', 'Tylko w logach', 'Przez console.log'], correctAnswer: 1 },
    ],
    references: [
      { title: 'Page.goto() API', url: 'https://playwright.dev/docs/api/class-page#page-goto' },
      { title: 'Navigation Guide', url: 'https://playwright.dev/docs/navigations' },
    ],
    tipsAndTricks: [
      '💡 Dla SPA zawsze używaj networkidle - load może być za wcześnie.',
      '💡 baseURL w configu upraszcza wszystkie nawigacje w testach.',
      '💡 Blokuj zbędne zasoby (fonty, analytics, obrazy) dla szybszych testów.',
    ],
    commonMistakes: [
      { mistake: 'Używanie load dla SPA', solution: 'SPA ładują treść dynamicznie po load. Używaj networkidle lub waitForURL.' },
      { mistake: 'Brak obsługi timeout', solution: 'Zawsze ustaw rozsądny timeout dla page.goto() w zależności od środowiska.' },
    ],
  },
};
