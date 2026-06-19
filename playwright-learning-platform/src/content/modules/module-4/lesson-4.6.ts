import type { Lesson } from '../../../renderer/types';
export const lesson4_6: Lesson = {
  id: '4.6', moduleId: 4, title: 'Geolocation, Permissions i Device Emulation', duration: '90 min',
  description: 'Testuj geolokalizację, uprawnienia, emulację urządzeń, dark mode i offline',
  order: 6, difficulty: 'intermediate',
  tags: ['geolocation', 'permissions', 'device', 'emulation', 'dark-mode', 'offline', 'responsive'],
  content: {
    objective: `Po ukończeniu tej lekcji będziesz umiał:
- Ustawiać geolokalizację i testować permission dialogs
- Emulować urządzenia mobilne (iPhone, Pixel, tablety)
- Testować dark/light mode, offline i slow network
- Konfigurować timezone, locale i reduced motion`,
    theory: `# 4.6: Geolocation, Permissions i Device Emulation

## Geolocation

\`\`\`typescript
// Ustaw geolokalizację w kontekście
const context = await browser.newContext({
  geolocation: { latitude: 52.2297, longitude: 21.0122 }, // Warszawa
  permissions: ['geolocation'],
});
const page = await context.newPage();

// Zmień w trakcie testu
await context.setGeolocation({ latitude: 48.8566, longitude: 2.3522 }); // Paryż

// Zweryfikuj na stronie
await page.goto('https://maps.example.com');
await expect(page.locator('.location')).toContainText('Paryż');
\`\`\`

## Permissions

\`\`\`typescript
const context = await browser.newContext({
  permissions: ['geolocation', 'notifications', 'camera', 'microphone'],
});

// Grant permissions per type
const context = await browser.newContext({
  permissions: ['clipboard-read', 'clipboard-write'],
});

// Sprawdź stan uprawnienia
const granted = await page.evaluate(() =>
  navigator.permissions.query({ name: 'geolocation' })
);
\`\`\`

## Device Emulation

\`\`\`typescript
import { devices } from '@playwright/test';

// iPhone 14
const iPhone = devices['iPhone 14'];
const context = await browser.newContext({ ...iPhone });

// Pixel 7
const pixel = devices['Pixel 7'];
const context2 = await browser.newContext({ ...pixel, locale: 'pl-PL' });

// iPad Pro
const iPad = devices['iPad Pro'];
const context3 = await browser.newContext({ ...iPad });

// W configu – projects
projects: [
  { name: 'mobile-chrome', use: { ...devices['Pixel 7'] } },
  { name: 'mobile-safari', use: { ...devices['iPhone 14'] } },
];
\`\`\`

## Custom Device

\`\`\`typescript
const context = await browser.newContext({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 3,
  isMobile: true,
  hasTouch: true,
  userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X)',
});
\`\`\`

## Dark / Light Mode

\`\`\`typescript
// Dark mode
const darkCtx = await browser.newContext({ colorScheme: 'dark' });
const darkPage = await darkCtx.newPage();
await expect(darkPage.locator('body')).toHaveCSS('background-color', 'rgb(18, 18, 18)');

// W configu
use: { colorScheme: 'dark' },
\`\`\`

## Offline Mode

\`\`\`typescript
const context = await browser.newContext({ offline: true });
const page = await context.newPage();
await page.goto('https://example.com'); // używa Service Worker cache jeśli dostępny
\`\`\`

## Slow Network / Throttling

\`\`\`typescript
// Symuluj wolne 3G
const context = await browser.newContext();
const page = await context.newPage();

// Użyj CDP do throttlingu (Chromium)
const client = await page.context().newCDPSession(page);
await client.send('Network.emulateNetworkConditions', {
  offline: false,
  downloadThroughput: (500 * 1024) / 8, // 500 Kbps
  uploadThroughput: (500 * 1024) / 8,
  latency: 400, // ms
});
\`\`\`

## Timezone i Locale

\`\`\`typescript
const context = await browser.newContext({
  timezoneId: 'America/New_York',
  locale: 'en-US',
});
// Daty i liczby będą sformatowane po amerykańsku
\`\`\`

## Reduced Motion

\`\`\`typescript
const context = await browser.newContext({ reducedMotion: 'reduce' });
// Animacje CSS będą wyłączone – testy szybsze i stabilniejsze
\`\`\`

## Forced Colors (High Contrast)

\`\`\`typescript
const context = await browser.newContext({ forcedColors: 'active' });
// Testuj dostępność dla trybu wysokiego kontrastu
\`\`\`

## Responsive Testing – wiele viewportów

\`\`\`typescript
projects: [
  { name: 'mobile', use: { viewport: { width: 375, height: 812 } } },
  { name: 'tablet', use: { viewport: { width: 768, height: 1024 } } },
  { name: 'desktop', use: { viewport: { width: 1920, height: 1080 } } },
],
\`\`\`

## Rozdział podręcznikowy

### Wprowadzenie

Zagadnienie **Geolocation, Permissions i Device Emulation** należy rozumieć nie jako pojedynczą technikę, lecz jako fragment większego systemu jakości. W profesjonalnym projekcie tester full stack porusza się pomiędzy wymaganiami biznesowymi, kodem aplikacji, interfejsem użytkownika, API, bazą danych, środowiskiem uruchomieniowym i procesem dostarczania. Ta lekcja mieści się w obszarze **automatyzacji interfejsu użytkownika i API**, a więc koncentruje się na projektowaniu wiarygodnych testów na styku przeglądarki, sieci i aplikacji.

Zakres lekcji można streścić następująco: Testuj geolokalizację, uprawnienia, emulację urządzeń, dark mode i offline.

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

test('Geolocation, Permissions i Device Emulation: scenariusz opisany językiem domeny', async ({ page }, testInfo) => {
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
      `import { test, expect, devices } from '@playwright/test';
test('geolocation i permissions', async ({ browser }) => {
  const ctx = await browser.newContext({
    geolocation: { latitude: 52.2297, longitude: 21.0122 },
    permissions: ['geolocation'],
  });
  const page = await ctx.newPage();
  await page.goto('https://example.com/location');
  await expect(page.locator('.coords')).toContainText('52.23');
  await ctx.close();
});`,
      `test('mobile emulation: iPhone 14', async ({ browser }) => {
  const ctx = await browser.newContext({ ...devices['iPhone 14'] });
  const page = await ctx.newPage();
  await page.goto('https://example.com');
  const viewport = page.viewportSize();
  expect(viewport?.width).toBe(390);
  // Testuj touch
  await page.locator('button').tap();
  await ctx.close();
});`,
    ],
    exercises: [
      { id: 'ex-4.6-1', title: 'Geolocation test', description: 'Ustaw geolokalizację i zweryfikuj na stronie.' },
      { id: 'ex-4.6-2', title: 'Permission denied', description: 'Testuj zachowanie gdy użytkownik odrzuci uprawnienia.' },
      { id: 'ex-4.6-3', title: 'iPhone 14 emulation', description: 'Użyj devices["iPhone 14"] i zweryfikuj viewport + touch.' },
      { id: 'ex-4.6-4', title: 'Dark mode', description: 'Przetestuj stronę w trybie dark.' },
      { id: 'ex-4.6-5', title: 'Offline mode', description: 'Uruchom stronę offline i sprawdź Service Worker cache.' },
      { id: 'ex-4.6-6', title: 'Slow network', description: 'Zasymuluj wolne 3G i zweryfikuj loading states.' },
    ],
    quiz: [
      { id: 'q4.6-1', question: 'Jak ustawić geolokalizację w Playwright?', options: ['Nie da się', 'context.newContext({ geolocation: { lat, lng } })', 'page.setGPS()', 'Tylko przez mock'], correctAnswer: 1 },
      { id: 'q4.6-2', question: 'Jakie są stany uprawnień?', options: ['On/Off', 'granted, denied, prompt', 'True/False', 'Allow/Block'], correctAnswer: 1 },
      { id: 'q4.6-3', question: 'Co to jest device emulation?', options: ['Prawdziwe urządzenie', 'Symulacja urządzenia mobilnego (viewport, UA, touch)', 'Nowy browser', 'Plugin'], correctAnswer: 1 },
      { id: 'q4.6-4', question: 'Jak ustawić dark mode?', options: ['Nie da się', "colorScheme: 'dark' w context options", 'CSS tylko', 'Przez JavaScript'], correctAnswer: 1 },
      { id: 'q4.6-5', question: 'Jak testować offline mode?', options: ['Wyłącz WiFi', 'offline: true w context options', 'Nie da się', 'Tylko w production'], correctAnswer: 1 },
      { id: 'q4.6-6', question: 'Co robi devices registry?', options: ['Nic', 'Zawiera predefiniowane konfigurację popularnych urządzeń', 'Lista błędów', 'Rejestr testów'], correctAnswer: 1 },
      { id: 'q4.6-7', question: 'Jaka jest różnica między tap() a click()?', options: ['To samo', 'tap() symuluje dotyk (mobile), click() symuluje klik myszy', 'tap() jest szybsze', 'click() nie działa na mobile'], correctAnswer: 1 },
      { id: 'q4.6-8', question: 'Co robi reducedMotion?', options: ['Nic', 'Wyłącza animacje CSS – szybsze i stabilniejsze testy', 'Przyspiesza animacje', 'Dodaje więcej animacji'], correctAnswer: 1 },
      { id: 'q4.6-9', question: 'Jak skonfigurować timezone?', options: ['Nie da się', "timezoneId: 'Europe/Warsaw' w context options", 'Tylko systemowo', 'Przez .env'], correctAnswer: 1 },
      { id: 'q4.6-10', question: 'Co to jest forcedColors?', options: ['Nic', 'Tryb wysokiego kontrastu – do testowania dostępności', 'Wymuszone kolory marki', 'Nowy CSS'], correctAnswer: 1 },
    ],
    references: [
      { title: 'Playwright Emulation Guide', url: 'https://playwright.dev/docs/emulation' },
      { title: 'Devices List', url: 'https://playwright.dev/docs/api/class-playwright#playwright-devices' },
    ],
    tipsAndTricks: [
      '💡 Używaj predefiniowanych devices zamiast ręcznej konfiguracji viewport + UA.',
      '💡 reducedMotion: "reduce" przyspiesza testy i eliminuje flaky animations.',
      '💡 Testuj przynajmniej 3 viewporty: mobile, tablet, desktop.',
      '💡 offline: true świetne do testowania Service Worker caching.',
    ],
    commonMistakes: [
      { mistake: 'Ręczne ustawianie viewport + UA zamiast devices', solution: 'devices["iPhone 14"] zawiera viewport, UA, DPR, touch – użyj gotowej konfiguracji.' },
      { mistake: 'Nie testowanie dark mode', solution: 'Coraz więcej użytkowników używa dark mode – dodaj testy z colorScheme: "dark".' },
    ],
  },
};
