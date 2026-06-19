import type { Lesson } from '../../../renderer/types';

export const lesson3_3: Lesson = {
  id: '3.3', moduleId: 3, title: 'API Response Assertions', duration: '90 min',
  description: 'Testuj API z Playwright: status codes, JSON validation, headers, schema, paginacja i CRUD',
  order: 3, difficulty: 'beginner',
  tags: ['API', 'request', 'response', 'JSON', 'status', 'headers', 'schema', 'pagination', 'CRUD'],
  content: {
    objective: `Po ukończeniu tej lekcji będziesz umiał:
- Wykonywać requesty API używając request fixture
- Walidować status codes, headers i body odpowiedzi
- Sprawdzać strukturę JSON (schema validation)
- Testować paginację, sortowanie i filtrowanie
- Obsługiwać błędy API (4xx, 5xx)
- Testować pełny przepływ CRUD`,
    theory: `# 3.3: API Response Assertions

## API Testing z Playwright

Playwright ma wbudowaną fixture \`request\` – nie potrzebujesz axios/fetch!

\`\`\`typescript
import { test, expect } from '@playwright/test';

test('GET users', async ({ request }) => {
  const response = await request.get('https://jsonplaceholder.typicode.com/users/1');
  expect(response.status()).toBe(200);
  const user = await response.json();
  expect(user.id).toBe(1);
});
\`\`\`

## HTTP Methods

\`\`\`typescript
// GET – pobierz dane
const resp = await request.get('/api/users');

// POST – utwórz
const resp = await request.post('/api/users', {
  data: { name: 'Jan', email: 'jan@test.pl' },
});

// PUT – zastąp cały zasób
const resp = await request.put('/api/users/1', {
  data: { name: 'Jan Kowalski', email: 'jan@test.pl' },
});

// PATCH – zaktualizuj częściowo
const resp = await request.patch('/api/users/1', {
  data: { name: 'Jan K.' },
});

// DELETE – usuń
const resp = await request.delete('/api/users/1');

// Headers
const resp = await request.get('/api/users', {
  headers: { 'Authorization': 'Bearer token123' },
});
\`\`\`

## Response Object – kompletny interfejs

\`\`\`typescript
const resp = await request.get('/api/users/1');

resp.status();        // 200, 201, 404...
resp.statusText();    // 'OK', 'Created', 'Not Found'...
resp.ok();            // true dla 200-299
resp.url();           // final URL (po redirectach)
resp.headers();       // obiekt { 'content-type': 'application/json', ... }
await resp.json();    // sparsowany JSON
await resp.text();    // surowy tekst
await resp.body();    // Buffer
\`\`\`

## Status Code Assertions

\`\`\`typescript
// Sukces
expect(resp.status()).toBe(200);   // OK
expect(resp.status()).toBe(201);   // Created
expect(resp.status()).toBe(204);   // No Content (DELETE)

// Błędy klienta
expect(resp.status()).toBe(400);   // Bad Request
expect(resp.status()).toBe(401);   // Unauthorized
expect(resp.status()).toBe(403);   // Forbidden
expect(resp.status()).toBe(404);   // Not Found
expect(resp.status()).toBe(422);   // Unprocessable Entity

// Błędy serwera
expect(resp.status()).toBe(500);   // Internal Server Error

// Skrót
expect(resp.ok()).toBeTruthy();    // true dla 200-299
\`\`\`

## JSON Response Validation

\`\`\`typescript
const user = await resp.json();

// Podstawowe sprawdźenia
expect(user).toHaveProperty('id');
expect(user).toHaveProperty('name');
expect(user).toHaveProperty('email');
expect(user.email).toMatch(/@/);

// Partial match
expect(user).toMatchObject({
  id: 1,
  name: 'Leanne Graham',
});

// Tablice
const users = await resp.json();
expect(Array.isArray(users)).toBeTruthy();
expect(users).toHaveLength(10);
expect(users[0]).toHaveProperty('id');
\`\`\`

## Headers Assertions

\`\`\`typescript
const headers = resp.headers();
expect(headers['content-type']).toContain('application/json');
expect(headers).toHaveProperty('cache-control');
\`\`\`

## Error Response Verification

\`\`\`typescript
const resp = await request.get('/api/users/999');
expect(resp.status()).toBe(404);
const error = await resp.json();
expect(error).toHaveProperty('message');
expect(error.message).toContain('not found');
\`\`\`

## CRUD – pełny przepływ

\`\`\`typescript
test('CRUD flow', async ({ request }) => {
  // CREATE
  const createResp = await request.post('/api/users', {
    data: { name: 'Test User', email: 'test@test.pl' },
  });
  expect(createResp.status()).toBe(201);
  const created = await createResp.json();
  const userId = created.id;

  // READ
  const readResp = await request.get(\`/api/users/\${userId}\`);
  expect(readResp.status()).toBe(200);
  expect(await readResp.json()).toMatchObject({ name: 'Test User' });

  // UPDATE
  const updateResp = await request.put(\`/api/users/\${userId}\`, {
    data: { name: 'Updated User', email: 'test@test.pl' },
  });
  expect(updateResp.status()).toBe(200);

  // DELETE
  const deleteResp = await request.delete(\`/api/users/\${userId}\`);
  expect(deleteResp.status()).toBe(204);

  // VERIFY deletion
  const verifyResp = await request.get(\`/api/users/\${userId}\`);
  expect(verifyResp.status()).toBe(404);
});
\`\`\`

## Paginacja

\`\`\`typescript
const resp = await request.get('/api/users?page=1&limit=10');
const data = await resp.json();
expect(data).toHaveProperty('items');
expect(data).toHaveProperty('total');
expect(data).toHaveProperty('page', 1);
expect(data.items.length).toBeLessThanOrEqual(10);
\`\`\`

## Schema Validation (z Ajv)

\`\`\`typescript
import Ajv from 'ajv';
const ajv = new Ajv();
const schema = {
  type: 'object',
  required: ['id', 'name', 'email'],
  properties: {
    id: { type: 'number' },
    name: { type: 'string' },
    email: { type: 'string', format: 'email' },
  },
};
const user = await resp.json();
const valid = ajv.validate(schema, user);
expect(valid).toBeTruthy();
\`\`\`

## Response Timing

\`\`\`typescript
const start = Date.now();
const resp = await request.get('/api/users');
const duration = Date.now() - start;
expect(duration).toBeLessThan(2000); // max 2 sekundy
\`\`\`

## Rozdział podręcznikowy

### Wprowadzenie

Zagadnienie **API Response Assertions** należy rozumieć nie jako pojedynczą technikę, lecz jako fragment większego systemu jakości. W profesjonalnym projekcie tester full stack porusza się pomiędzy wymaganiami biznesowymi, kodem aplikacji, interfejsem użytkownika, API, bazą danych, środowiskiem uruchomieniowym i procesem dostarczania. Ta lekcja mieści się w obszarze **automatyzacji interfejsu użytkownika i API**, a więc koncentruje się na projektowaniu wiarygodnych testów na styku przeglądarki, sieci i aplikacji.

Zakres lekcji można streścić następująco: Testuj API z Playwright: status codes, JSON validation, headers, schema, paginacja i CRUD.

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

test('API Response Assertions: scenariusz opisany językiem domeny', async ({ page }, testInfo) => {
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
test('pełny CRUD flow z walidacją JSON', async ({ request }) => {
  // CREATE
  const createResp = await request.post('/api/users', {
    data: { name: 'Jan Kowalski', email: 'jan@example.com' },
  });
  expect(createResp.status()).toBe(201);
  const user = await createResp.json();
  expect(user).toMatchObject({ name: 'Jan Kowalski', email: 'jan@example.com' });
  expect(user).toHaveProperty('id');
  // READ
  const readResp = await request.get(\`/api/users/\${user.id}\`);
  expect(readResp.ok()).toBeTruthy();
  // UPDATE
  const updateResp = await request.patch(\`/api/users/\${user.id}\`, {
    data: { name: 'Jan K.' },
  });
  expect(updateResp.status()).toBe(200);
  // DELETE
  const deleteResp = await request.delete(\`/api/users/\${user.id}\`);
  expect(deleteResp.status()).toBe(204);
});`,
    ],
    exercises: [
      { id: 'ex-3.3-1', title: 'GET request i status 200', description: 'Pobierz dane i zweryfikuj status 200.' },
      { id: 'ex-3.3-2', title: 'POST request i 201', description: 'Utwórz zasób i sprawdź status 201 + response body.' },
      { id: 'ex-3.3-3', title: 'JSON validation', description: 'Sprawdź strukturę JSON: properties, types, nested objects.' },
      { id: 'ex-3.3-4', title: 'Error response (404, 422)', description: 'Sprawdź strukturę błędu dla nieistniejącego zasobu.' },
      { id: 'ex-3.3-5', title: 'CRUD flow', description: 'Zaimplementuj pełny przepływ: Create → Read → Update → Delete.' },
      { id: 'ex-3.3-6', title: 'Pagination test', description: 'Sprawdź paginację: page, limit, total, items.' },
      { id: 'ex-3.3-7', title: 'Response timing', description: 'Zmierz czas odpowiedzi i sprawdź czy nie przekracza limitu.' },
    ],
    quiz: [
      { id: 'q3.3-1', question: 'Co to jest request fixture w Playwright?', options: ['Nic', 'Wbudowane API do wykonywania HTTP requestów (nie potrzebujesz axios/fetch)', 'Plugin', 'Nowy typ testu'], correctAnswer: 1 },
      { id: 'q3.3-2', question: 'Jaka jest różnica między response.json() a response.text()?', options: ['To samo', 'json() parsuje JSON, text() zwraca surowy string', 'text() nie istnieje', 'json() jest szybsze'], correctAnswer: 1 },
      { id: 'q3.3-3', question: 'Co oznacza status code 201?', options: ['OK', 'Created – zasób został utworzony', 'No Content', 'Bad Request'], correctAnswer: 1 },
      { id: 'q3.3-4', question: 'Co robi response.ok()?', options: ['Nic', 'Zwraca true dla statusów 200-299', 'Sprawdza content-type', 'Usuwa response'], correctAnswer: 1 },
      { id: 'q3.3-5', question: 'Jak zweryfikować Content-Type header?', options: ["Nie da się", "expect(resp.headers()['content-type']).toContain('application/json')", 'Tylko przez fetch', 'Przez console.log'], correctAnswer: 1 },
      { id: 'q3.3-6', question: 'Kiedy użyć 204 vs 200 dla DELETE?', options: ['Zawsze 200', '204 = No Content (brak body), 200 = jest body z potwierdzeniem', 'Zawsze 204', 'Obojętnie'], correctAnswer: 1 },
      { id: 'q3.3-7', question: 'Jaka jest różnica między PUT a PATCH?', options: ['To samo', 'PUT zastępuje cały zasób, PATCH aktualizuje częściowo', 'PATCH nie istnieje', 'PUT jest szybsze'], correctAnswer: 1 },
      { id: 'q3.3-8', question: 'Co to jest JSON schema validation?', options: ['Nic', 'Sprawdzanie struktury JSON według zdefiniowanego schematu', 'Parsowanie JSON', 'Formatowanie JSON'], correctAnswer: 1 },
      { id: 'q3.3-9', question: 'Jak sprawdźić paginację w API response?', options: ['Nie da się', 'Sprawdź properties: items, total, page, limit', 'Tylko przez UI', 'Przez console.log'], correctAnswer: 1 },
      { id: 'q3.3-10', question: 'Co oznacza status 401 vs 403?', options: ['To samo', '401 Unauthorized (brak logowania), 403 Forbidden (zalogowany ale brak uprawnień)', '403 nie istnieje', '401 to timeout'], correctAnswer: 1 },
    ],
    references: [
      { title: 'Playwright API Testing', url: 'https://playwright.dev/docs/api-testing' },
      { title: 'APIRequestContext', url: 'https://playwright.dev/docs/api/class-apirequestcontext' },
    ],
    tipsAndTricks: [
      '💡 Używaj request fixture – nie potrzebujesz axios, fetch ani supertest.',
      '💡 response.ok() to szybki skrót dla sprawdźenia sukcesu (200-299).',
      '💡 Dla CRUD testów: CREATE → READ verify → UPDATE → READ verify → DELETE → verify 404.',
      '💡 toMatchObject() jest idealne do API – sprawdźasz tylko istotne pola.',
      '💡 Mierz czas odpowiedzi dla krytycznych endpointów.',
    ],
    commonMistakes: [
      { mistake: 'Importowanie axios/fetch gdy Playwright ma request fixture', solution: 'request fixture jest wbudowana i ma spójne API z resztą Playwrighta.' },
      { mistake: 'Brak weryfikacji DELETE (nie sprawdźasz czy zasób faktycznie zniknął)', solution: 'Po DELETE zawsze wykonaj GET i sprawdź 404.' },
    ],
  },
};
