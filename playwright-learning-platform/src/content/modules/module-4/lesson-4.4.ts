import type { Lesson } from '../../../renderer/types';
export const lesson4_4: Lesson = {
  id: '4.4', moduleId: 4, title: 'Network Interception i Mocking', duration: '120 min',
  description: 'Mockuj API, blokuj zasoby, modyfikuj requesty i odpowiedzi z page.route()',
  order: 4, difficulty: 'intermediate',
  tags: ['network', 'mock', 'route', 'interception', 'API', 'HAR', 'block'],
  content: {
    objective: `Po ukończeniu tej lekcji będziesz umiał:
- Mockować odpowiedzi API z page.route() i route.fulfill()
- Blokować niepotrzebne zasoby (obrazy, fonty, analytics)
- Modyfikować requesty i odpowiedzi w locie
- Nagrywać i odtwarzać HAR (HTTP Archive)
- Symulować błędy sieciowe (4xx, 5xx, timeout)`,
    theory: `# 4.4: Network Interception i Mocking

## page.route() – podstawy

\`\`\`typescript
// Przechwyć wszystkie requesty do /api/users
await page.route('**/api/users', async (route) => {
  // route.request() – informacje o requeście
  console.log(route.request().url());
  console.log(route.request().method());
  console.log(route.request().postDataJSON());

  // Trzy możliwe akcje:
  // 1. route.continue() – przepuść normalnie
  // 2. route.fulfill() – zwróć mockowaną odpowiedź
  // 3. route.abort() – zablokuj request
});
\`\`\`

## Mockowanie odpowiedzi (fulfill)

\`\`\`typescript
await page.route('**/api/users', async (route) => {
  await route.fulfill({
    status: 200,
    contentType: 'application/json',
    body: JSON.stringify([
      { id: 1, name: 'Jan Kowalski' },
      { id: 2, name: 'Anna Nowak' },
    ]),
    headers: { 'X-Custom': 'mock' },
  });
});
// Teraz każdy GET /api/users zwróci mockowane dane!
\`\`\`

## Dynamiczne mockowanie

\`\`\`typescript
await page.route('**/api/users/*', async (route) => {
  const url = route.request().url();
  const id = url.split('/').pop();
  await route.fulfill({
    status: 200,
    body: JSON.stringify({ id: Number(id), name: \`User \${id}\` }),
  });
});
\`\`\`

## Blokowanie zasobów (abort)

\`\`\`typescript
// Blokuj wszystkie obrazy – szybsze testy!
await page.route('**/*.{png,jpg,jpeg,gif,svg,webp}', route => route.abort());

// Blokuj analytics
await page.route('**/google-analytics.com/**', route => route.abort());
await page.route('**/googletagmanager.com/**', route => route.abort());

// Blokuj fonty i CSS (jeśli nie testujesz wizualnie)
await page.route('**/*.{woff,woff2,ttf,eot}', route => route.abort());
\`\`\`

## Modyfikacja requestów

\`\`\`typescript
await page.route('**/api/**', async (route) => {
  const headers = { ...route.request().headers(), 'X-Modified': 'true' };
  await route.continue({ headers });
});
\`\`\`

## Mockowanie błędów

\`\`\`typescript
// 404
await page.route('**/api/users/999', route =>
  route.fulfill({ status: 404, body: JSON.stringify({ error: 'Not found' }) })
);

// 500
await page.route('**/api/users', route =>
  route.fulfill({ status: 500, body: JSON.stringify({ error: 'Server error' }) })
);

// Network failure
await page.route('**/api/**', route => route.abort('internetdisconnected'));
\`\`\`

## GraphQL mockowanie

\`\`\`typescript
await page.route('**/graphql', async (route) => {
  const body = route.request().postDataJSON();
  if (body?.operationName === 'GetUser') {
    await route.fulfill({
      status: 200,
      body: JSON.stringify({
        data: { user: { id: 1, name: 'Mock User' } },
      }),
    });
  } else {
    await route.continue();
  }
});
\`\`\`

## HAR – nagrywanie i odtwarzanie

\`\`\`typescript
// Nagraj HAR
const context = await browser.newContext({
  recordHar: { path: 'network.har' },
});

// Odtwórz z HAR
await page.routeFromHAR('network.har');
// Wszystkie requesty będą odpowiadać z HAR!

// Aktualizuj HAR gdy API się zmieni
await page.routeFromHAR('network.har', { update: true });
\`\`\`

## page.waitForRequest / waitForResponse

\`\`\`typescript
// Czekaj na konkretny request
await page.waitForRequest(req => req.url().includes('/api/users') && req.method() === 'POST');

// Czekaj na odpowiedź
const resp = await page.waitForResponse(resp => resp.url().includes('/api/users') && resp.status() === 200);
const data = await resp.json();
\`\`\`

## WebSocket mockowanie

\`\`\`typescript
await page.routeWebSocket('wss://ws.example.com', ws => {
  ws.onMessage(message => {
    if (message === 'ping') ws.send('pong');
    else ws.send(JSON.stringify({ echo: message }));
  });
});
\`\`\`

## Rozdział podręcznikowy

### Wprowadzenie

Zagadnienie **Network Interception i Mocking** należy rozumieć nie jako pojedynczą technikę, lecz jako fragment większego systemu jakości. W profesjonalnym projekcie tester full stack porusza się pomiędzy wymaganiami biznesowymi, kodem aplikacji, interfejsem użytkownika, API, bazą danych, środowiskiem uruchomieniowym i procesem dostarczania. Ta lekcja mieści się w obszarze **automatyzacji interfejsu użytkownika i API**, a więc koncentruje się na projektowaniu wiarygodnych testów na styku przeglądarki, sieci i aplikacji.

Zakres lekcji można streścić następująco: Mockuj API, blokuj zasoby, modyfikuj requesty i odpowiedzi z page.route().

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

test('Network Interception i Mocking: scenariusz opisany językiem domeny', async ({ page }, testInfo) => {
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
test('mock API i blokuj obrazy', async ({ page }) => {
  // Mock users API
  await page.route('**/api/users', route => route.fulfill({
    status: 200,
    body: JSON.stringify([{ id: 1, name: 'Mock User' }]),
  }));
  // Blokuj obrazy dla szybkości
  await page.route('**/*.{png,jpg,gif}', route => route.abort());
  await page.goto('https://example.com');
  await expect(page.locator('.user-name')).toHaveText('Mock User');
});`,
      `test('GraphQL mocking', async ({ page }) => {
  await page.route('**/graphql', route => {
    const { operationName } = route.request().postDataJSON() || {};
    if (operationName === 'GetProducts') {
      return route.fulfill({ status: 200, body: JSON.stringify({ data: { products: [] } }) });
    }
    return route.continue();
  });
});`,
    ],
    exercises: [
      { id: 'ex-4.4-1', title: 'Mock GET API', description: 'Zwróć mockowane dane dla endpointu GET /api/users.' },
      { id: 'ex-4.4-2', title: 'Mock POST z dynamiczną odpowiedzią', description: 'Mockuj POST i zwróć dane zależne od request body.' },
      { id: 'ex-4.4-3', title: 'Blokuj wszystkie obrazy', description: 'Użyj route.abort() do zablokowania obrazów.' },
      { id: 'ex-4.4-4', title: 'Mockuj 500 error', description: 'Zwróć status 500 dla konkretnego endpointu.' },
      { id: 'ex-4.4-5', title: 'GraphQL mock', description: 'Mockuj odpowiedź GraphQL na podstawie operationName.' },
      { id: 'ex-4.4-6', title: 'HAR recording i replay', description: 'Nagraj HAR, potem odtwórz go w innym teście.' },
      { id: 'ex-4.4-7', title: 'Symulacja slow network', description: 'Dodaj opóźnienie do odpowiedzi API.' },
    ],
    quiz: [
      { id: 'q4.4-1', question: 'Co robi page.route()?', options: ['Nic', 'Przechwytuje requesty sieciowe i pozwala je mockować/modyfikować/blokować', 'Nawiguje', 'Zamyka stronę'], correctAnswer: 1 },
      { id: 'q4.4-2', question: 'Jaka jest różnica między route.fulfill() a route.continue()?', options: ['To samo', 'fulfill() zwraca mockowaną odpowiedź, continue() przepuszcza request dalej', 'continue() blokuje', 'fulfill() nie istnieje'], correctAnswer: 1 },
      { id: 'q4.4-3', question: 'Co robi route.abort()?', options: ['Nic', 'Blokuje request – symuluje błąd sieci', 'Przepuszcza request', 'Opóźnia request'], correctAnswer: 1 },
      { id: 'q4.4-4', question: 'Jak zablokować wszystkie obrazy?', options: ['Nie da się', "page.route('**/*.{png,jpg}', route => route.abort())", 'page.block("images")', 'Tylko w config'], correctAnswer: 1 },
      { id: 'q4.4-5', question: 'Co to jest HAR file?', options: ['Plik dźwiękowy', 'HTTP Archive – nagranie wszystkich requestów i odpowiedzi', 'Nowy format', 'Plik HTML'], correctAnswer: 1 },
      { id: 'q4.4-6', question: 'Jak czekać na konkretną odpowiedź API?', options: ['page.waitForTimeout', 'page.waitForResponse(predykat)', 'page.wait(1000)', 'Nie da się'], correctAnswer: 1 },
      { id: 'q4.4-7', question: 'Jak mockować GraphQL?', options: ['Nie da się', 'Sprawdź operationName w postDataJSON() i route.fulfill() dla konkretnych operacji', 'Tylko REST', 'Przez HAR'], correctAnswer: 1 },
      { id: 'q4.4-8', question: 'Co robi page.routeFromHAR()?', options: ['Nic', 'Odtwarza odpowiedzi z pliku HAR zamiast prawdziwych requestów', 'Nagrywa HAR', 'Usuwa HAR'], correctAnswer: 1 },
      { id: 'q4.4-9', question: 'Jak zasymulować błąd sieci?', options: ["Nie da się", "route.abort('internetdisconnected')", 'route.fulfill(500)', 'Wyłącz WiFi'], correctAnswer: 1 },
      { id: 'q4.4-10', question: 'Jaka jest różnica między page.route() a context.route()?', options: ['To samo', 'page.route() dotyczy jednej strony, context.route() wszystkich stron w kontekście', 'context.route() nie istnieje', 'page.route() jest szybsze'], correctAnswer: 1 },
    ],
    references: [
      { title: 'Playwright Network Guide', url: 'https://playwright.dev/docs/network' },
      { title: 'Route API', url: 'https://playwright.dev/docs/api/class-route' },
    ],
    tipsAndTricks: [
      '💡 Blokuj niepotrzebne zasoby (obrazy, fonty, analytics) dla 2-3x szybszych testów.',
      '💡 HAR replay jest świetny do stabilnych testów offline.',
      '💡 GraphQL: sprawdźaj operationName w postDataJSON() do precyzyjnego mockowania.',
      '💡 route.fallback() pozwala przekazać request do następnego handlera.',
    ],
    commonMistakes: [
      { mistake: 'Mockowanie zbyt dużej liczby endpointów', solution: 'Mockuj tylko zewnętrzne zależności. Testuj prawdziwe API regularnie.' },
      { mistake: 'Brak czyszczenia route po teście', solution: 'Route są automatycznie czyszczone gdy page/context jest zamykany.' },
    ],
  },
};
