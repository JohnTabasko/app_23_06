import type { Lesson } from '../../../renderer/types';

export const lesson2_1: Lesson = {
  id: '2.1',
  moduleId: 2,
  title: 'Browser, Context i Page - Complete Understanding',
  duration: '90 min',
  description: 'Zrozum hierarchię Browser → Context → Page oraz zarządzanie instancjami przeglądarki',
  order: 1,
  difficulty: 'beginner',
  tags: ['browser', 'context', 'page', 'hierarchia', 'launch', 'izolacja'],
  content: {
    objective: `Po ukończeniu tej lekcji będziesz umiał:
- Wyjaśnić hierarchię Browser → Context → Page
- Launchować przeglądarkę z różnymi opcjami
- Tworzyć i zarządzać Browser Contexts
- Pracować z wieloma stronami w jednym kontekście
- Używać persistent context i storage state
- Implementować browser pool dla wydajności`,
    theory: `# 2.1: Browser, Context i Page

## Hierarchia: Browser → Context → Page

\`\`\`
Browser (instancja przeglądarki)
├── Context 1 (izolowana sesja użytkownika 1)
│   ├── Page A (karta/okno)
│   ├── Page B
│   └── Page C
├── Context 2 (izolowana sesja użytkownika 2)
│   ├── Page D
│   └── Page E
└── Context 3
    └── Page F
\`\`\`

### Browser
- **Browser** = pojedyncza instancja przeglądarki (Chromium/Firefox/WebKit)
- Jeden browser może mieć **wiele contextów**
- Zamknięcie browsera zamyka **wszystkie** strony i konteksty
- Browser to najdroższy zasób - uruchomienie trwa 1-2 sekundy

### Browser Context
- **Context** = izolowana sesja przeglądarki
- Własne cookies, localStorage, sessionStorage, cache
- **Kluczowa cecha**: contexty są od siebie całkowicie odseparowane
- Tworzenie contextu jest tanie (~50-100ms)
- Każdy test dostaje własny context automatycznie (izolacja!)

### Page
- **Page** = pojedyncza karta/okno przeglądarki
- Wiele stron może istnieć w jednym kontekście
- Strony w tym samym kontekście **dzielą** cookies i storage
- Strony w różnych kontekstach są **całkowicie odizolowane**

## Launch vs launchPersistentContext

\`\`\`typescript
// Standard launch - tworzy tymczasowe dane przeglądarki
const browser = await chromium.launch();
const context = await browser.newContext();
const page = await context.newPage();

// Persistent context - dane są zachowywane między sesjami
const context = await chromium.launchPersistentContext('./user-data-dir', {
  headless: false,
});
\`\`\`

**Kiedy używać persistent context?**
- Gdy potrzebujesz zachować cookies/login między restartami
- Testowanie z długotrwałymi sesjami
- Profilowanie przeglądarki
- Debugowanie z zachowanym stanem

## Launch options - najważniejsze

\`\`\`typescript
const browser = await chromium.launch({
  headless: true,           // true/false/'new'
  slowMo: 50,              // spowalnia operacje o 50ms (do debugowania)
  args: [
    '--disable-gpu',
    '--no-sandbox',        // CI/Docker
    '--disable-dev-shm-usage', // Docker
    '--start-maximized',
  ],
  channel: 'chrome',       // użyj zainstalowanego Chrome
  devtools: true,          // otwórz DevTools automatycznie
  downloadsPath: './downloads',
  timeout: 30000,
  proxy: {
    server: 'http://proxy:8080',
    username: 'user',
    password: 'pass',
  },
});
\`\`\`

## Context options - kompletna lista

| Opcja | Opis | Przykład |
|-------|------|----------|
| storageState | Stan cookies/localStorage | 'auth/state.json' |
| viewport | Rozmiar widoku | { width: 1920, height: 1080 } |
| locale | Język | 'pl-PL' |
| timezoneId | Strefa czasowa | 'Europe/Warsaw' |
| geolocation | Pozycja GPS | { latitude: 52.2, longitude: 21.0 } |
| permissions | Uprawnienia | ['geolocation'] |
| colorScheme | Tryb jasny/ciemny | 'dark' |
| userAgent | Custom User Agent | 'CustomBot 1.0' |
| recordVideo | Nagrywaj wideo | { dir: 'videos/' } |
| recordHar | Nagrywaj HAR | { path: 'network.har' } |
| offline | Tryb offline | true |
| httpCredentials | Basic auth | { username, password } |
| ignoreHTTPSErrors | Ignoruj SSL | true |
| bypassCSP | Omiń CSP | true |
| javaScriptEnabłęd | Włącz/wyłącz JS | false |
| strictSelectors | Strict mode | true |

## StorageState - pomiń logowanie

\`\`\`typescript
// Zapisz stan po zalogowaniu
const context = await browser.newContext();
const page = await context.newPage();
await page.goto('/login');
await page.fill('#email', 'admin@test.com');
await page.fill('#password', 'secret');
await page.click('button[type="submit"]');
await context.storageState({ path: 'auth/admin.json' });

// W testach - używaj zapisanego stanu
test.use({ storageState: 'auth/admin.json' });
test('test jako admin', async ({ page }) => {
  await page.goto('/dashboard');
  // Już zalogowany!
});
\`\`\`

## Browser pool - wzorzec wydajnościowy

\`\`\`typescript
class BrowserPool {
  private browsers: Map<string, Browser> = new Map();

  async getBrowser(type: 'chromium' | 'firefox' | 'webkit') {
    if (!this.browsers.has(type)) {
      this.browsers.set(type, await ({ chromium, firefox, webkit })[type].launch());
    }
    return this.browsers.get(type)!;
  }

  async newContext(browserType: string) {
    const browser = await this.getBrowser(browserType as any);
    return browser.newContext(); // tanie!
  }

  async cleanup() {
    for (const b of this.browsers.values()) await b.close();
  }
}
\`\`\`

## Browser events

\`\`\`typescript
browser.on('disconnected', () => {
  console.log('Browser zamknięty - cleanup!');
});
\`\`\`

## Multi-context scenarios

- **Różni użytkownicy jednocześnie**: admin + user + gość
- **Różne geolokalizacje**: PL vs USA vs Japonia
- **Różne uprawnienia**: kamera, mikrofon, powiadomienia
- **A/B testing**: różne warianty UI w różnych contextach
- **Multi-tenant**: różne organizacje w SaaS

## Rozdział podręcznikowy

### Wprowadzenie

Zagadnienie **Browser, Context i Page - Complete Understanding** należy rozumieć nie jako pojedynczą technikę, lecz jako fragment większego systemu jakości. W profesjonalnym projekcie tester full stack porusza się pomiędzy wymaganiami biznesowymi, kodem aplikacji, interfejsem użytkownika, API, bazą danych, środowiskiem uruchomieniowym i procesem dostarczania. Ta lekcja mieści się w obszarze **podstaw automatyzacji Playwright**, a więc koncentruje się na fundamentach narzędzia, jego architekturze oraz świadomym przygotowaniu środowiska pracy.

Zakres lekcji można streścić następująco: Zrozum hierarchię Browser → Context → Page oraz zarządzanie instancjami przeglądarki.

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

test('Browser, Context i Page - Complete Understanding: scenariusz opisany językiem domeny', async ({ page }, testInfo) => {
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
      `import { chromium } from 'playwright';
// Pełny przykład: Browser → Context → Page z izolacją
(async () => {
  const browser = await chromium.launch({ headless: false, slowMo: 100 });
  const adminCtx = await browser.newContext({ viewport: { width: 1920, height: 1080 }, locale: 'pl-PL' });
  const mobileCtx = await browser.newContext({ viewport: { width: 375, height: 812 }, isMobile: true, hasTouch: true });
  const adminPage = await adminCtx.newPage();
  const mobilePage = await mobileCtx.newPage();
  await adminPage.goto('https://example.com');
  await mobilePage.goto('https://example.com');
  console.log('Admin cookies:', await adminCtx.cookies());
  console.log('Mobile cookies:', await mobileCtx.cookies());
  await browser.close();
})();`,
      `// Persistent context - dane przetrwają restart
import { chromium } from 'playwright';
(async () => {
  const context = await chromium.launchPersistentContext('./browser-data', { headless: false });
  const page = await context.newPage();
  await page.goto('https://example.com');
  await context.addCookies([{ name: 'session', value: 'persistent-token', domain: 'example.com', path: '/' }]);
  await context.close();
  console.log('✅ Dane zachowane w ./browser-data');
})();`,
    ],
    exercises: [
      { id: 'ex-2.1-1', title: 'Stwórz 3 contexty z różnymi użytkownikami', description: 'Uruchom Chromium, stwórz 3 oddzielne contexty z różnymi cookies. Zweryfikuj izolację.', startingCode: `import { chromium } from 'playwright';\n(async () => {\n  const browser = await chromium.launch();\n  // TODO: 3 contexty z różnymi cookies\n  await browser.close();\n})();` },
      { id: 'ex-2.1-2', title: 'Demonstracja izolacji cookies', description: 'W context1 ustaw cookie X, w context2 sprawdź że go nie ma.' },
      { id: 'ex-2.1-3', title: 'Persistent context - test trwałości', description: 'Użyj launchPersistentContext, zapisz stan, zamknij, otwórz ponownie i sprawdź.' },
      { id: 'ex-2.1-4', title: 'Storage state - zapisz i wczytaj', description: 'Zasymuluj logowanie, zapisz storageState, użyj go w nowym kontekście.' },
      { id: 'ex-2.1-5', title: 'Browser pool implementation', description: 'Zaimplementuj klasę BrowserPool dla współdzielenia browserów.' },
    ],
    quiz: [
      { id: 'q2.1-1', question: 'Jaka jest poprawna hierarchia Browser/Context/Page?', options: ['Page→Context→Browser', 'Browser→Page→Context', 'Browser→Context→Page', 'Context→Browser→Page'], correctAnswer: 2 },
      { id: 'q2.1-2', question: 'Czym różni się launch() od launchPersistentContext()?', options: ['Nie ma różnicy', 'launchPersistentContext zachowuje dane między sesjami', 'launch jest szybsze', 'Persistent nie wspiera headless'], correctAnswer: 1 },
      { id: 'q2.1-3', question: 'Co się stanie z pages gdy zamkniesz context?', options: ['Pages zostaną', 'Wszystkie pages zostaną automatycznie zamknięte', 'Pages przeniosą się', 'Zostanie rzucony wyjątek'], correctAnswer: 1 },
      { id: 'q2.1-4', question: 'Kiedy użyć multiple contexts zamiast multiple browsers?', options: ['Zawsze wielu browserów', 'Contexty są lżejsze - do izolacji sesji bez narzutu nowego browsera', 'Nigdy', 'Tylko do API'], correctAnswer: 1 },
      { id: 'q2.1-5', question: 'Co to jest storageState?', options: ['Stan RAM', 'Zapisany stan cookies i localStorage do pomijania logowania', 'Konfiguracja dysku', 'Stan przeglądarki'], correctAnswer: 1 },
      { id: 'q2.1-6', question: 'Co robi opcja slowMo?', options: ['Przyspiesza testy', 'Spowalnia operacje o X ms - do debugowania', 'Wyłącza animacje', 'Zmniejsza pamięć'], correctAnswer: 1 },
      { id: 'q2.1-7', question: 'Co robi bypassCSP w context options?', options: ['Wyłącza CSP strony - przydatne gdy CSP blokuje testy', 'Przyspiesza ładowanie', 'Wyłącza JS', 'Blokuje requesty'], correctAnswer: 0 },
      { id: 'q2.1-8', question: 'Jak skonfigurować tryb offline?', options: ['Nie da się', 'offline: true w context options', 'Wyłącz WiFi', 'Zmienna środowiskowa'], correctAnswer: 1 },
      { id: 'q2.1-9', question: 'Co to jest HAR recording?', options: ['Nagrywanie dźwięku', 'HTTP Archive - zapis wszystkich requestów/responseów do .har', 'Nagrywanie wideo', 'Logi konsoli'], correctAnswer: 1 },
      { id: 'q2.1-10', question: 'Jaka jest różnica między close() a disconnect()?', options: ['Brak', 'close() zamyka poprawnie, disconnect() natychmiast bez czekania', 'disconnect() bezpieczniejsze', 'close() nie działa w CI'], correctAnswer: 1 },
      { id: 'q2.1-11', question: 'Co to jest CDP session?', options: ['Protokół HTTP', 'Chrome DevTools Protocol - bezpośrednia komunikacja z silnikiem Chromium', 'Format pliku', 'Sesja użytkownika'], correctAnswer: 1 },
      { id: 'q2.1-12', question: 'Podaj 3 przykłady browser args.', options: ['--fast, --small, --quiet', '--no-sandbox, --disable-gpu, --disable-dev-shm-usage', '--debug, --log, --test', '--open, --close, --reload'], correctAnswer: 1 },
      { id: 'q2.1-13', question: 'Jaka jest różnica między viewport a screen?', options: ['To samo', 'viewport to obszar widoku strony, screen to rozmiar całego ekranu', 'screen jest większy', 'viewport dotyczy tylko mobile'], correctAnswer: 1 },
      { id: 'q2.1-14', question: 'Co robi strictSelectors?', options: ['Wyłącza selektóry', 'Rzuca błąd gdy selektor pasuje do wielu elementów', 'Przyspiesza selektóry', 'Ignoruje błędy'], correctAnswer: 1 },
      { id: 'q2.1-15', question: 'Jak przekazać HTTP credentials?', options: ['Nie da się', 'httpCredentials: { username, password } w context options', 'Tylko przez header', 'Przez URL'], correctAnswer: 1 },
    ],
    references: [
      { title: 'Playwright Browser API', url: 'https://playwright.dev/docs/api/class-browser' },
      { title: 'Browser Contexts', url: 'https://playwright.dev/docs/api/class-browsercontext' },
      { title: 'Auth Guide', url: 'https://playwright.dev/docs/auth' },
    ],
    tipsAndTricks: [
      '💡 Context jest tańszy niż nowy browser - używaj contextów do izolacji testów.',
      '💡 storageState to ogromna oszczędność czasu - pomiń logowanie w każdym teście.',
      '💡 W CI/Docker zawsze dodawaj --no-sandbox i --disable-dev-shm-usage.',
      '💡 slowMo: 50 świetne do debugowania - widzisz każdy krok.',
    ],
    commonMistakes: [
      { mistake: 'Tworzenie nowego browsera dla każdego testu', solution: 'Browser jest ciężki - twórz go raz (beforeAll), dla każdego testu tylko nowy context.', codeExample: '// ❌ const browser = await chromium.launch(); // per test\n// ✅ Browser współdzielony, context per test' },
      { mistake: 'Brak zamykania browsera', solution: 'Zawsze zamykaj browser w afterAll. Wiszące procesy zużywają RAM.' },
    ],
  },
};
