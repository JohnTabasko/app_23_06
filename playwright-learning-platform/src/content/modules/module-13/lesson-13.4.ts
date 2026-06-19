import type { Lesson } from "../../../renderer/types";
export const lesson13_4: Lesson = {
  id: "13.4", moduleId: 13, title: "Testy na rzeczywistych urządzeniach i testy mobilne", duration: "90 min",
  description: "BrowserStack, SauceLabs, real device testing, device emulation, viewport testing, network throttling, offline mode, locale/timezone/geolocation testing, mobile strategy",
  order: 4, difficulty: "advanced",
  tags: ["real-device", "BrowserStack", "SauceLabs", "mobile", "emulation", "viewport", "locale", "offline", "throttling"],
  content: {
    objective: `Po ukończeniu tej lekcji:
- Rozumiesz różnice miedzy emulacja a testami na realnych urządzeniach
- Konfigurujesz BrowserStack i SauceLabs dla testow Playwright
- Uzywasz wbudowanej emulacji urządzeń (devices, viewport, locale, timezone)
- Testujesz tryb offline i wolne polaczenia sieciowe
- Testujesz wiele jezykow/lokalizacji jednoczesnie
- Masz strategie: emulacja jako baza, real device dla krytycznych sciezek`,
    theory: `# 13.4: Testy na rzeczywistych urządzeniach i testy mobilne

## Dlaczego realne urządzeńia?

Emulacja w Chromium to nie to samo co prawdziwy iPhone. Roznice:
- **Rendering**: Safari na iOS renderuje inaczej niz Chromium
- **Dotyk**: Gesture API, viewport, orientation roznia sie miedzy urządzeńiami
- **Wydajnosc**: Procesor i RAM urządzeńia mobilnego to nie desktop
- **Network**: LTE/5G ma inne charakterystyki niz ethernet
- **OS-specific bugs**: Safari iOS ma swoje bugi, Chrome Android swoje

**Kiedy emulacja wystarcza, a kiedy real device:**
| Scenariusz | Emulacja | Real Device |
|-----------|----------|------------|
| Testy funkcjonalne UI | ✅ | ✅ |
| Testy responsywnosci (viewport) | ✅ | ✅ |
| Touch events | ✅ (ograniczone) | ✅ |
| Safari iOS specific bugs | ❌ | ✅ |
| Wydajnosc na starych urządzeniach | ❌ | ✅ |
| Geolokalizacja, czujniki | ✅ | ✅ |
| Integracje natywne (kamera, GPS) | ❌ | ✅ |

## BrowserStack - testy w chmurze

\`\`\`typescript
// playwright.config.ts - projekty BrowserStack
export default defineConfig({
  projects: [
    // Real device - iPhone 15
    {
      name: "iPhone 15",
      use: {
        connectOptions: {
          wsEndpoint: "wss://cdp.browserstack.com/pw?token=" + process.env.BS_TOKEN,
        },
        capabilities: {
          "browserName": "playwright-webkit",
          "device": "iPhone 15",
          "os_version": "17",
          "realMobile": true,
        },
      },
    },
    // Desktop - Windows + Chrome
    {
      name: "Windows Chrome",
      use: {
        connectOptions: {
          wsEndpoint: "wss://cdp.browserstack.com/pw?token=" + process.env.BS_TOKEN,
        },
        capabilities: {
          "browser": "chrome",
          "browser_version": "latest",
          "os": "Windows",
          "os_version": "11",
        },
      },
    },
  ],
});
\`\`\`

## SauceLabs - alternatywa dla BrowserStack

\`\`\`typescript
{
  connectOptions: {
    wsEndpoint: "wss://ondemand.us-west-1.saucelabs.com/playwright?token="
      + process.env.SAUCE_USERNAME + ":" + process.env.SAUCE_ACCESS_KEY,
  },
}
\`\`\`

## Device Emulation w Playwright (bez chmury)

Playwright ma wbudowane emulacje urządzeń:

\`\`\`typescript
test("iPhone 12 emulacja", async ({ browser }) => {
  const iPhone12 = devices[\"iPhone 12\"];
  const context = await browser.newContext({
    ...iPhone12,
    locale: "pl-PL",
    timezoneId: "Europe/Warsaw",
    geolocation: { latitude: 52.2297, longitude: 21.0122 },
    permissions: ["geolocation"],
  });
  const page = await context.newPage();
  await page.goto("/");
  // Testuje jak iPhone 12 w Warszawie
});
\`\`\`

**Dostepne urządzeńia:** \`playwright.devices\` - iPhone, iPad, Galaxy, Pixel, Kindle, Nexus i wiele innych.

## Testy responsywnosci i viewport

\`\`\`typescript
const VIEWPORTS = {
  mobile: { width: 375, height: 812 },   // iPhone X
  tablet: { width: 768, height: 1024 },  // iPad
  desktop: { width: 1440, height: 900 }, // Desktop
};

Object.entries(VIEWPORTS).forEach(([name, viewport]) => {
  test(\`layout na \${name}\`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await page.goto("/");
    // Sprawdz czy kluczowe elementy sa widoczne
    await expect(page.locator("nav")).toBeVisible();
    await expect(page.locator("footer")).toBeVisible();
  });
});
\`\`\`

## Network Throttling i Offline Mode

\`\`\`typescript
// Offline test
test("offline mode", async ({ context, page }) => {
  await context.setOffline(true);
  await page.goto("/");
  // Sprawdz czy wyswietla sie komunikat "Brak polaczenia"
  await expect(page.locator("text=Brak polaczenia")).toBeVisible();
});

// Wolne polaczenie
test("Slow 3G - retry", async ({ page }) => {
  const client = await page.context().newCDPSession(page);
  await client.send("Network.emulateNetworkConditions", {
    downloadThroughput: (500 * 1024) / 8,
    uploadThroughput: (500 * 1024) / 8,
    latency: 400,
  });
  await page.goto("/");
  // Strona powinna sie zaladowac mimo wolnego lacza
  await expect(page.locator("h1")).toBeVisible({ timeout: 30000 });
});
\`\`\`

## Testy lokalizacyjne (i18n, l10n)

\`\`\`typescript
const LOCALES = [
  { locale: "pl-PL", expectedTitle: "Witaj" },
  { locale: "en-US", expectedTitle: "Welcome" },
  { locale: "de-DE", expectedTitle: "Willkommen" },
];

LOCALES.forEach(({ locale, expectedTitle }) => {
  test(\`locale: \${locale}\`, async ({ browser }) => {
    const context = await browser.newContext({ locale });
    const page = await context.newPage();
    await page.goto("/");
    await expect(page.locator("h1")).toHaveText(expectedTitle);
  });
});
\`\`\`

## Testy timezone

\`\`\`typescript
test("strefa czasowa Tokyo", async ({ browser }) => {
  const context = await browser.newContext({
    timezoneId: "Asia/Tokyo",
  });
  const page = await context.newPage();
  await page.goto("/events");
  // Sprawdz czy wydarzenia wyswietlaja sie w JST
});
\`\`\`

## Kiedy używać real device vs emulacje

**Strategia (budzetowe podejscie):**
1. **100% testow** na emulacji (Chromium desktop + mobile viewport)
2. **20% krytycznych testow** na emulacji Safari (WebKit)
3. **5% najwazniejszych sciezek** na real device (BrowserStack)
4. **Release testing** - pelna suita na top 5 urządzeniach

**Nie testuj wszystkiego na real device** - to zbyt drogie i wolne. Emulacja wystarcza dla 80% przypadkow.

## Podsumowanie

Testy na realnych urządzeniach to koniecznosc dla krytycznych sciezek. BrowserStack/SauceLabs daja dostęp do setek urządzeń bez fizycznego labu. Emulacja Playwright (devices, viewport, locale, timezone) wystarcza dla wiekszosci testow. Strategia: emulacja jako baza, real device dla kluczowych sciezek.

## Rozdział podręcznikowy

### Wprowadzenie

Zagadnienie **Testy na rzeczywistych urządzeniach i testy mobilne** należy rozumieć nie jako pojedynczą technikę, lecz jako fragment większego systemu jakości. W profesjonalnym projekcie tester full stack porusza się pomiędzy wymaganiami biznesowymi, kodem aplikacji, interfejsem użytkownika, API, bazą danych, środowiskiem uruchomieniowym i procesem dostarczania. Ta lekcja mieści się w obszarze **testów niefunkcjonalnych**, a więc koncentruje się na wydajności, bezpieczeństwie, dostępności, regresji wizualnej i zgodności.

Zakres lekcji można streścić następująco: BrowserStack, SauceLabs, real device testing, device emulation, viewport testing, network throttling, offline mode, locale/timezone/geolocation testing, mobile strategy.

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

test('Testy na rzeczywistych urządzeniach i testy mobilne: scenariusz opisany językiem domeny', async ({ page }, testInfo) => {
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
      `// BrowserStack real device
{
  name: "iPhone 15",
  use: {
    connectOptions: {
      wsEndpoint: "wss://cdp.browserstack.com/pw?token=" + process.env.BS_TOKEN,
    },
    capabilities: { "device": "iPhone 15", "realMobile": true },
  },
}`,
      `// Device emulation w Playwright
const iPhone = devices[\"iPhone 12\"];
const context = await browser.newContext({
  ...iPhone,
  locale: "pl-PL",
  timezoneId: "Europe/Warsaw",
  geolocation: { latitude: 52.23, longitude: 21.01 },
  permissions: ["geolocation"],
});`,
      `// Offline mode
await context.setOffline(true);
await page.goto("/");
await expect(page.locator("text=Brak polaczenia")).toBeVisible();`,
      `// Multi-locale testing
["pl-PL","en-US","de-DE"].forEach(locale => {
  test(locale, async ({ browser }) => {
    const ctx = await browser.newContext({ locale });
    const page = await ctx.newPage();
    await page.goto("/");
  });
});`
    ],
    exercises: [
      { id: "ex-13-4-1", title: "BrowserStack setup", description: "Zaloz konto BrowserStack (free tier). Dodaj wsEndpoint do playwright.config.ts. Uruchom 1 test na real device iPhone." },
      { id: "ex-13-4-2", title: "Device emulation", description: "Uzyj devices[\"iPhone 12\"] i devices[\"Galaxy S9+\"]. Porownaj wyglad strony na obu." },
      { id: "ex-13-4-3", title: "Offline mode", description: "Dodaj test offline mode. Czy Twoja strona obsluguje brak sieci? Pokazuje komunikat?" },
      { id: "ex-13-4-4", title: "Multi-locale", description: "Przetestuj strone w 3 jezykach. Czy wszystkie kluczowe elementy sa przetlumaczone?" },
      { id: "ex-13-4-5", title: "Timezone", description: "Przetestuj date/czas w Tokyo i Warsaw. Czy format daty jest poprawny w obu strefach?" },
      { id: "ex-13-4-6", title: "Mobile strategy", description: "Stworz strategie testow mobilnych: 80% emulacja, 15% WebKit, 5% real device." }
    ],
    quiz: [
      { id: "q13-4-1", question: "Emulacja vs real device - co jest dokladniejsze?", options: ["Emulacja", "Real device", "To samo", "Zaden"], correctAnswer: 1 },
      { id: "q13-4-2", question: "BrowserStack daje:", options: ["Nic", "Testy na realnych urządzeniach w chmurze", "Szybsze testy", "Lokalne testy"], correctAnswer: 1 },
      { id: "q13-4-3", question: "Jak emulowac iPhone w Playwright?", options: ["Nie da sie", "devices[\"iPhone 12\"]", "Tylko BrowserStack", "Tylko Safari"], correctAnswer: 1 },
      { id: "q13-4-4", question: "context.setOffline(true) robi:", options: ["Nic", "Symuluje brak polaczenia sieciowego", "Wylacza test", "Resetuje"], correctAnswer: 1 },
      { id: "q13-4-5", question: "Locale w newContext sluzy do:", options: ["Nic", "Testowania roznych jezykow/lokalizacji", "Szybszych testow", "Mniej kodu"], correctAnswer: 1 },
      { id: "q13-4-6", question: "Kiedy NIE używać real device?", options: ["Zawsze", "Proste testy funkcjonalne (emulacja wystarcza)", "Nigdy", "W CI"], correctAnswer: 1 },
      { id: "q13-4-7", question: "Ile % testow na real device?", options: ["100%", "~5% krytycznych sciezek", "0%", "50%"], correctAnswer: 1 },
      { id: "q13-4-8", question: "timezoneId sluzy do:", options: ["Nic", "Testowania w roznych strefach czasowych", "Wydajnosci", "Formatowania"], correctAnswer: 1 }
    ],
    references: [
      { title: "BrowserStack Playwright", url: "https://www.browserstack.com/docs/automate/playwright" },
      { title: "SauceLabs Playwright", url: "https://docs.saucelabs.com/web-apps/automated-testing/playwright/" },
      { title: "Playwright Devices", url: "https://playwright.dev/docs/emulation#devices" },
      { title: "Playwright Emulation", url: "https://playwright.dev/docs/emulation" }
    ],
    tipsAndTricks: [
      "BrowserStack/SauceLabs: zacznij od free tier. Wystarcza do nauki i malych projektow.",
      "Emulacja Playwright (devices) wystarcza dla 80% testow mobilnych.",
      "Real device tylko dla: Safari iOS bugs, wydajność, natywne API.",
      "Testuj offline mode - to czesty scenariusz w mobile.",
      "Multi-locale przez newContext({ locale }) - nie musisz miec wielu instancji.",
      "Strategia: emulacja daily, real device przed releasem."
    ],
    commonMistakes: [
      { mistake: "Testowanie wszystkiego na real device", solution: "Drogie i wolne. Emulacja wystarcza dla 80% testow. Real tylko dla krytycznych." },
      { mistake: "Brak testow mobilnych w ogole", solution: "50%+ ruchu to mobile. Brak testow mobilnych = brak pokrycia polowy użytkownikow." },
      { mistake: "Emulacja tylko desktop viewport", solution: "Strona moze wygladac dobrze na 1440px i fatalnie na 375px. Testuj różne viewporty." },
      { mistake: "Brak testow offline", solution: "Mobile = czeste przerwania sieci. Twoja strona musi obslugiwac brak polaczenia." }
    ],
  },
};
