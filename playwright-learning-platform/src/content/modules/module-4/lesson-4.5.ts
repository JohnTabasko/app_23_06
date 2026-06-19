import type { Lesson } from '../../../renderer/types';
export const lesson4_5: Lesson = {
  id: '4.5', moduleId: 4, title: 'Authentication Strategies', duration: '120 min',
  description: 'Opanuj logowanie: storageState, JWT, OAuth, MFA, SSO i globalSetup',
  order: 5, difficulty: 'intermediate',
  tags: ['auth', 'login', 'JWT', 'OAuth', 'storageState', 'MFA', 'SSO', 'globalSetup'],
  content: {
    objective: `Po ukończeniu tej lekcji będziesz umiał:
- Implementować globalSetup z logowaniem raz na wszystkie testy
- Używać storageState do pomijania logowania
- Testować JWT, OAuth 2.0, MFA i SSO
- Zarządzać wieloma rolami użytkowników
- Bezpiecznie przechowywać credentials`,
    theory: `# 4.5: Authentication Strategies

## GlobalSetup – zaloguj się raz

\`\`\`typescript
// config/global-setup.ts
import { chromium, FullConfig } from '@playwright/test';

async function globalSetup(config: FullConfig) {
  const browser = await chromium.launch();
  const context = await browser.newContext();
  const page = await context.newPage();

  // Zaloguj się
  await page.goto(process.env.BASE_URL + '/login');
  await page.getByLabel('Email').fill(process.env.TEST_USER!);
  await page.getByLabel('Password').fill(process.env.TEST_PASS!);
  await page.getByRole('button', { name: 'Login' }).click();
  await page.waitForURL('**/dashboard');

  // Zapisz stan
  await context.storageState({ path: 'auth/storage-state.json' });
  await browser.close();
}
export default globalSetup;
\`\`\`

\`\`\`typescript
// playwright.config.ts
export default defineConfig({
  globalSetup: './config/global-setup.ts',
  use: {
    storageState: 'auth/storage-state.json', // automatycznie pomija logowanie!
  },
});
\`\`\`

## StorageState – pomiń logowanie

\`\`\`typescript
// Zapisz stan
await context.storageState({ path: 'auth/admin.json' });

// Użyj w configu (globalnie)
use: { storageState: 'auth/admin.json' }

// Użyj per test
test.use({ storageState: 'auth/admin.json' });
test('admin dashboard', async ({ page }) => {
  await page.goto('/dashboard');
  // Już zalogowany!
});

// Różni użytkownicy
test.describe('Admin', () => {
  test.use({ storageState: 'auth/admin.json' });
  test('admin features', async ({ page }) => { /* ... */ });
});
test.describe('User', () => {
  test.use({ storageState: 'auth/user.json' });
  test('user dashboard', async ({ page }) => { /* ... */ });
});
\`\`\`

## JWT Authentication

\`\`\`typescript
// Przez API – szybsze niż UI login!
test('JWT auth via API', async ({ request, page }) => {
  const resp = await request.post('/api/auth/login', {
    data: { email: 'user@test.pl', password: 'pass123' },
  });
  const { token } = await resp.json();
  // Wstrzyknij token do localStorage
  await page.goto('/');
  await page.evaluate((t) => localStorage.setItem('token', t), token);
  await page.reload();
  // Zalogowany!
  await expect(page.locator('.user-name')).toContainText('User');
});
\`\`\`

## OAuth 2.0 Flow

\`\`\`typescript
test('OAuth login flow', async ({ page }) => {
  await page.goto('/login');
  const [popup] = await Promise.all([
    page.waitForEvent('popup'),
    page.click('text=Login with Google'),
  ]);
  await popup.waitForLoadState();
  // W popupie – zaloguj się
  await popup.fill('input[type="email"]', process.env.GOOGLE_USER!);
  await popup.click('text=Next');
  // Popup zamyka się automatycznie po OAuth
  await popup.waitForEvent('close', { timeout: 30000 });
  // Główna strona – zalogowana
  await expect(page.locator('.avatar')).toBeVisible();
});
\`\`\`

## HTTP Basic Auth

\`\`\`typescript
const context = await browser.newContext({
  httpCredentials: { username: 'admin', password: 'secret' },
});
const page = await context.newPage();
await page.goto('https://protected.example.com'); // Auto-login!
\`\`\`

## MFA (TOTP)

\`\`\`typescript
test('MFA login', async ({ page }) => {
  await page.goto('/login');
  await page.getByLabel('Email').fill('user@test.pl');
  await page.getByLabel('Password').fill('pass123');
  await page.getByRole('button', { name: 'Login' }).click();
  // Strona MFA
  await expect(page.locator('.mfa-input')).toBeVisible();
  // Wygeneruj TOTP code
  const { authenticator } = require('otplib');
  const code = authenticator.generate(process.env.TOTP_SECRET!);
  await page.getByLabel('Code').fill(code);
  await page.getByRole('button', { name: 'Verify' }).click();
  await expect(page).toHaveURL('/dashboard');
});
\`\`\`

## API-based auth setup (najszybsze!)

\`\`\`typescript
test('auth przez API', async ({ request, context }) => {
  const resp = await request.post('/api/login', {
    data: { email: 'test@test.pl', password: 'pass' },
  });
  expect(resp.status()).toBe(200);
  const cookies = resp.headers()['set-cookie'];
  await context.addCookies(
    cookies.split(';').map(c => {
      const [name, value] = c.trim().split('=');
      return { name, value, domain: 'localhost', path: '/' };
    })
  );
  // Teraz context jest zalogowany!
});
\`\`\`

## Rozdział podręcznikowy

### Wprowadzenie

Zagadnienie **Authentication Strategies** należy rozumieć nie jako pojedynczą technikę, lecz jako fragment większego systemu jakości. W profesjonalnym projekcie tester full stack porusza się pomiędzy wymaganiami biznesowymi, kodem aplikacji, interfejsem użytkownika, API, bazą danych, środowiskiem uruchomieniowym i procesem dostarczania. Ta lekcja mieści się w obszarze **automatyzacji interfejsu użytkownika i API**, a więc koncentruje się na projektowaniu wiarygodnych testów na styku przeglądarki, sieci i aplikacji.

Zakres lekcji można streścić następująco: Opanuj logowanie: storageState, JWT, OAuth, MFA, SSO i globalSetup.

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

test('Authentication Strategies: scenariusz opisany językiem domeny', async ({ page }, testInfo) => {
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
      `// Global setup + storage state
import { test, expect } from '@playwright/test';
test.use({ storageState: 'auth/admin.json' });
test('admin dashboard', async ({ page }) => {
  await page.goto('/admin');
  await expect(page.locator('.admin-panel')).toBeVisible();
});`,
      `// Różne role użytkowników
test.describe('Admin tests', () => {
  test.use({ storageState: 'auth/admin.json' });
  test('manage users', async ({ page }) => { /* ... */ });
});
test.describe('User tests', () => {
  test.use({ storageState: 'auth/user.json' });
  test('view profile', async ({ page }) => { /* ... */ });
});`,
    ],
    exercises: [
      { id: 'ex-4.5-1', title: 'Global setup z logowaniem', description: 'Stwórz global-setup.ts który loguje się i zapisuje storageState.' },
      { id: 'ex-4.5-2', title: 'StorageState w teście', description: 'Użyj test.use({ storageState }) do pominięcia logowania.' },
      { id: 'ex-4.5-3', title: 'JWT przez API', description: 'Zaloguj się przez API, pobierz token, wstrzyknij do localStorage.' },
      { id: 'ex-4.5-4', title: 'OAuth popup flow', description: 'Obsłuż logowanie przez Google/Facebook w popupie.' },
      { id: 'ex-4.5-5', title: 'Multi-role testing', description: 'Użyj różnych storageState dla admina i zwykłego użytkownika.' },
      { id: 'ex-4.5-6', title: 'HTTP Basic Auth', description: 'Skonfiguruj httpCredentials w context options.' },
    ],
    quiz: [
      { id: 'q4.5-1', question: 'Co to jest storageState?', options: ['Stan dysku', 'Zapisany stan cookies/localStorage do ponownego użycia', 'Stan serwera', 'Plik konfiguracyjny'], correctAnswer: 1 },
      { id: 'q4.5-2', question: 'Jak zapisać storageState?', options: ['Nie da się', 'context.storageState({ path: "file.json" })', 'page.save()', 'localStorage.save()'], correctAnswer: 1 },
      { id: 'q4.5-3', question: 'Co robi globalSetup?', options: ['Nic', 'Uruchamia się RAZ przed wszystkimi testami – idealne do logowania', 'Setup per test', 'Konfiguracja przeglądarki'], correctAnswer: 1 },
      { id: 'q4.5-4', question: 'Co to jest JWT?', options: ['Format obrazu', 'JSON Web Token – zakodowany token autoryzacyjny', 'Nowy protokół', 'Typ pliku'], correctAnswer: 1 },
      { id: 'q4.5-5', question: 'Jak obsłużyć OAuth popup?', options: ['Nie da się', 'waitForEvent("popup") → interakcja w popupie → waitForEvent("close")', 'Tylko przez API', 'Przez cookies'], correctAnswer: 1 },
      { id: 'q4.5-6', question: 'Kiedy użyć API-based auth zamiast UI login?', options: ['Nigdy', 'Gdy chcesz szybciej zalogować użytkownika – API jest znacznie szybsze', 'Zawsze', 'Tylko w produkcji'], correctAnswer: 1 },
      { id: 'q4.5-7', question: 'Co to jest TOTP?', options: ['Protokół sieciowy', 'Time-based One-Time Password – kod ważny 30 sekund', 'Nowy format', 'Typ tokena'], correctAnswer: 1 },
      { id: 'q4.5-8', question: 'Jak testować różne role użytkowników?', options: ['Nie da się', 'test.use({ storageState }) per test.describe dla każdej roli', 'Nowy browser', 'Nowy projekt'], correctAnswer: 1 },
      { id: 'q4.5-9', question: 'Co robi httpCredentials?', options: ['Nic', 'Automatycznie dodaje Basic Auth header do wszystkich requestów', 'Szyfruje dane', 'Zapisuje hasła'], correctAnswer: 1 },
      { id: 'q4.5-10', question: 'Gdzie przechowywać credentials bezpiecznie?', options: ['W kodzie', 'W .env (nie commitować!) + process.env', 'W package.json', 'Publicznie'], correctAnswer: 1 },
    ],
    references: [
      { title: 'Playwright Auth Guide', url: 'https://playwright.dev/docs/auth' },
      { title: 'Global Setup', url: 'https://playwright.dev/docs/test-global-setup-teardown' },
    ],
    tipsAndTricks: [
      '💡 storageState to największa oszczędność czasu – logujesz raz, używasz wszędzie.',
      '💡 API-based login jest ~10x szybszy niż UI login.',
      '💡 globalSetup uruchamia się raz – świetne do przygotowania auth state dla wszystkich testów.',
      '💡 Oddzielne storageState per rola (admin.json, user.json) – czysta organizacja.',
    ],
    commonMistakes: [
      { mistake: 'Logowanie przez UI w każdym teście', solution: 'Użyj storageState lub API-based auth – loguj raz, używaj wszędzie.' },
      { mistake: 'Commitowanie storageState z prawdziwymi danymi', solution: 'Dodaj auth/ do .gitignore. Używaj testowych kont.' },
    ],
  },
};
