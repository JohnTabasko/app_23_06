import type { Lesson } from '../../../renderer/types';
export const lesson5_2: Lesson = {
  id: '5.2', moduleId: 5, title: 'Fixtures - Deep Dive', duration: '150 min',
  description: 'Opanuj dependency injection z fixtures: custom, worker-scoped, Page Object, API i auto-fixtures',
  order: 2, difficulty: 'intermediate',
  tags: ['fixtures', 'test-extend', 'worker-scope', 'auto-fixture', 'POM', 'dependency-injection'],
  content: {
    objective: `Po ukończeniu tej lekcji będziesz umiał:
- Rozumieć wbudowane fixtures (page, context, browser, request)
- Tworzyć custom fixtures z test.extend()
- Wybierać odpowiedni scope (test vs worker)
- Tworzyć Page Object fixtures i API fixtures
- Używać auto-fixtures do automatycznego setupu`,
    theory: `# 5.2: Fixtures – Deep Dive

## Czym są fixtures?

Fixtures to mechanizm **dependency injection** Playwrighta. Zamiast tworzyć obiekty ręcznie w każdym teście, deklarujesz je jako parametry – Playwright tworzy je, zarządza ich cyklem życia i sprząta po teście.

## Wbudowane fixtures

\`\`\`typescript
test('wbudowane fixtures', async ({
  page,         // izolowana strona (nowy context per test)
  context,      // browser context
  browser,      // instancja przeglądarki
  browserName,  // 'chromium' | 'firefox' | 'webkit'
  request,      // API request context
}) => {
  await page.goto('/');
  const resp = await request.get('/api/users');
});
\`\`\`

## Custom fixtures – test.extend()

\`\`\`typescript
// fixtures/my-fixtures.ts
import { test as base, expect } from '@playwright/test';

// Zdefiniuj typy
type MyFixtures = {
  todoPage: TodoPage;
  adminUser: { email: string; password: string };
};

// Rozszerz base test
export const test = base.extend<MyFixtures>({
  todoPage: async ({ page }, use) => {
    const todoPage = new TodoPage(page);
    await use(todoPage); // <-- przekaż do testu
    // cleanup po teście (opcjonalnie)
  },

  adminUser: async ({}, use) => {
    const user = { email: 'admin@test.pl', password: 'secret' };
    await use(user);
    // cleanup jeśli potrzebny
  },
});

export { expect } from '@playwright/test';
\`\`\`

\`\`\`typescript
// W teście:
import { test, expect } from '../fixtures/my-fixtures';
test('użycie custom fixtures', async ({ todoPage, adminUser }) => {
  await todoPage.goto();
  await todoPage.addTodo('Test');
  console.log('Admin:', adminUser.email); // 'admin@test.pl'
});
\`\`\`

## Fixture lifecycle i use()

\`\`\`typescript
const test = base.extend<{ db: Database }>({
  db: async ({}, use) => {
    // Setup – przed testem
    const db = await Database.connect();
    await db.migrate();
    console.log('✅ DB ready');

    await use(db); // <-- test wykonuje się TUTAJ

    // Teardown – po teście
    await db.cleanup();
    await db.close();
    console.log('🧹 DB cleaned');
  },
});
\`\`\`

## Test-scoped vs Worker-scoped

\`\`\`typescript
// Test-scoped (domyślnie) – tworzony dla KAŻDEGO testu
const test = base.extend<{ page: Page }>({
  page: async ({ context }, use) => {
    const page = await context.newPage();
    await use(page); // test używa
  },
});

// Worker-scoped – tworzony RAZ per worker
const test = base.extend<{}, { sharedDb: Database }>({
  sharedDb: [async ({}, use) => {
    const db = await Database.connect();
    await use(db);
    await db.close();
  }, { scope: 'worker' }], // <-- worker scope!
});
// Uwaga: worker-scoped fixtures są w DRUGIM generic parametrze!
\`\`\`

## Auto-fixtures (auto: true)

\`\`\`typescript
const test = base.extend<{ logger: Logger }>({
  logger: [async ({}, use) => {
    const logger = new Logger();
    await use(logger);
  }, { auto: true }], // <-- automatycznie dla każdego testu!
});
// Nie musisz deklarować logger w parametrach – jest dostępny zawsze
\`\`\`

## Page Object jako fixture

\`\`\`typescript
type PageObjects = {
  loginPage: LoginPage;
  productsPage: ProductsPage;
  checkoutPage: CheckoutPage;
};

export const test = base.extend<PageObjects>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  productsPage: async ({ page }, use) => {
    await use(new ProductsPage(page));
  },
  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },
});

// Użycie:
test('kup produkt', async ({ loginPage, productsPage, checkoutPage }) => {
  await loginPage.goto();
  await loginPage.login('user', 'pass');
  await productsPage.addToCart('Product 1');
  await checkoutPage.completeOrder();
});
\`\`\`

## API fixture

\`\`\`typescript
type ApiFixtures = { api: ApiClient };
export const test = base.extend<ApiFixtures>({
  api: async ({ request }, use) => {
    const client = new ApiClient(request, 'https://api.example.com');
    // Setup – pobierz token
    const { token } = await client.login('admin', 'pass');
    client.setToken(token);
    await use(client);
  },
});
\`\`\`

## Fixture dependencies

\`\`\`typescript
// dbUser zależy od db
const test = base.extend<{ db: Database; dbUser: User }>({
  db: async ({}, use) => { /* ... */ },
  dbUser: async ({ db }, use) => { // zależy od db!
    const user = await db.createUser({ name: 'Test' });
    await use(user);
    await db.deleteUser(user.id);
  },
});
\`\`\`

## Override wbudowanych fixtures

\`\`\`typescript
// Nadpisz domyślną page fixture
const test = base.extend<{ page: Page }>({
  page: async ({ browser }, use) => {
    const context = await browser.newContext({
      locale: 'pl-PL',
      timezoneId: 'Europe/Warsaw',
    });
    const page = await context.newPage();
    await use(page);
    await context.close();
  },
});
// Teraz każdy test ma polską stronę!
\`\`\`

## Rozdział podręcznikowy

### Wprowadzenie

Zagadnienie **Fixtures - Deep Dive** należy rozumieć nie jako pojedynczą technikę, lecz jako fragment większego systemu jakości. W profesjonalnym projekcie tester full stack porusza się pomiędzy wymaganiami biznesowymi, kodem aplikacji, interfejsem użytkownika, API, bazą danych, środowiskiem uruchomieniowym i procesem dostarczania. Ta lekcja mieści się w obszarze **automatyzacji interfejsu użytkownika i API**, a więc koncentruje się na projektowaniu wiarygodnych testów na styku przeglądarki, sieci i aplikacji.

Zakres lekcji można streścić następująco: Opanuj dependency injection z fixtures: custom, worker-scoped, Page Object, API i auto-fixtures.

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

test('Fixtures - Deep Dive: scenariusz opisany językiem domeny', async ({ page }, testInfo) => {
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
      `// fixtures.ts – kompletny zestaw
import { test as base, expect } from '@playwright/test';
import { LoginPage, DashboardPage } from '../pages';

type MyFixtures = {
  loginPage: LoginPage;
  dashboardPage: DashboardPage;
  adminUser: { email: string; password: string };
};

export const test = base.extend<MyFixtures>({
  adminUser: async ({}, use) => {
    await use({ email: process.env.ADMIN_EMAIL!, password: process.env.ADMIN_PASS! });
  },
  loginPage: async ({ page }, use) => { await use(new LoginPage(page)); },
  dashboardPage: async ({ page }, use) => { await use(new DashboardPage(page)); },
});
export { expect };`,
      `// test.spec.ts
import { test, expect } from './fixtures';
test('admin login', async ({ loginPage, adminUser, dashboardPage }) => {
  await loginPage.goto();
  await loginPage.login(adminUser.email, adminUser.password);
  await expect(dashboardPage.welcomeMessage).toBeVisible();
});`,
    ],
    exercises: [
      { id: 'ex-5.2-1', title: 'Pierwszy custom fixture', description: 'Stwórz prosty fixture z test.extend().' },
      { id: 'ex-5.2-2', title: 'Worker-scoped database fixture', description: 'Stwórz fixture z scope: worker dla połączenia DB.' },
      { id: 'ex-5.2-3', title: 'Page Object fixture', description: 'Zamień Page Object na fixture – wstrzykuj go do testów.' },
      { id: 'ex-5.2-4', title: 'API client fixture', description: 'Stwórz fixture który loguje przez API i udostępnia klienta.' },
      { id: 'ex-5.2-5', title: 'Auto-fixture dla loggera', description: 'Stwórz logger który automatycznie działa w każdym teście.' },
      { id: 'ex-5.2-6', title: 'Fixture z dependencies', description: 'Stwórz fixture który zależy od innego fixture.' },
      { id: 'ex-5.2-7', title: 'Override page fixture', description: 'Nadpisz wbudowaną page fixture z custom locale.' },
    ],
    quiz: [
      { id: 'q5.2-1', question: 'Co to są fixtures w Playwright?', options: ['Pliki testowe', 'Mechanizm dependency injection – test.extend()', 'Nowy typ testu', 'Plugin'], correctAnswer: 1 },
      { id: 'q5.2-2', question: 'Jaka jest różnica między test-scoped a worker-scoped?', options: ['To samo', 'Test-scoped tworzony per test, worker-scoped raz per worker (współdzielony)', 'Worker-scoped nie istnieje', 'Test-scoped jest szybszy'], correctAnswer: 1 },
      { id: 'q5.2-3', question: 'Co robi test.extend()?', options: ['Dodaje nowy test', 'Rozszerza bazowy test o custom fixtures', 'Usuwa test', 'Konfiguruje'], correctAnswer: 1 },
      { id: 'q5.2-4', question: 'Co to jest use() w fixture?', options: ['Hook', 'Funkcja przekazująca wartość fixture do testu – test wykonuje się między setup a teardown', 'Assertion', 'Logger'], correctAnswer: 1 },
      { id: 'q5.2-5', question: 'Kiedy użyć auto: true?', options: ['Nigdy', 'Gdy fixture ma być automatycznie dostępny w każdym teście (np. logger)', 'Zawsze', 'Tylko w CI'], correctAnswer: 1 },
      { id: 'q5.2-6', question: 'Kiedy użyć worker scope?', options: ['Nigdy', 'Dla drogich zasobów (DB, serwer) – tworzone raz, współdzielone', 'Zawsze', 'Tylko dla page'], correctAnswer: 1 },
      { id: 'q5.2-7', question: 'Co to jest fixture dependency?', options: ['Nic', 'Fixture który w parametrach bierze inny fixture', 'Okrężna zależność', 'Błąd'], correctAnswer: 1 },
      { id: 'q5.2-8', question: 'Jak nadpisać wbudowany page fixture?', options: ['Nie da się', "test.extend({ page: async ({ browser }, use) => { /* custom */ } })", 'Tylko w config', 'Przez dziedziczenie'], correctAnswer: 1 },
      { id: 'q5.2-9', question: 'Jak stworzyć Page Object fixture?', options: ['Nie da się', 'test.extend({ myPage: async ({ page }, use) => { await use(new MyPage(page)); } })', 'Tylko przez import', 'Przez konstruktor'], correctAnswer: 1 },
      { id: 'q5.2-10', question: 'Gdzie jest kod cleanup w fixture?', options: ['Nie ma', 'Po use() – kod po use() wykonuje się jako teardown', 'Przed use()', 'W afterEach'], correctAnswer: 1 },
      { id: 'q5.2-11', question: 'Co to jest fixture timeout?', options: ['Nic', 'Timeout na inicjalizację fixture – można ustawić per fixture', 'Globalny timeout', 'Timeout testu'], correctAnswer: 1 },
      { id: 'q5.2-12', question: 'Jak działa fixture composition (łączenie)?', options: ['Nie działa', 'Wiele test.extend() można łączyć – fixture się mergeują', 'Tylko jedno extend', 'Przez import'], correctAnswer: 1 },
    ],
    references: [
      { title: 'Playwright Fixtures Guide', url: 'https://playwright.dev/docs/test-fixtures' },
      { title: 'test.extend() API', url: 'https://playwright.dev/docs/api/class-test#test-extend' },
    ],
    tipsAndTricks: [
      '💡 Fixtures to najczystszy sposób na dzielenie setupu między testami.',
      '💡 Worker-scoped dla DB/serwera, test-scoped dla page/POM.',
      '💡 auto: true dla loggera/metrics – nie musisz deklarować w każdym teście.',
      '💡 Kod po use() to automatyczny cleanup – nie potrzebujesz afterEach!',
      '💡 Override page fixture by dodać locale/timezone/viewport globalnie.',
    ],
    commonMistakes: [
      { mistake: 'Tworzenie nowego Page Object w każdym teście ręcznie', solution: 'Użyj Page Object jako fixture – czystsze i automatycznie zarządzane.' },
      { mistake: 'Używanie test-scoped dla ciężkich zasobów (DB)', solution: 'Dla DB, serwerów, połączeń – użyj worker scope (tworzone raz).' },
    ],
  },
};
