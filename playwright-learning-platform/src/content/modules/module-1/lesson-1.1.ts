import type { Lesson } from '../../../renderer/types';

export const lesson1_1: Lesson = {
  id: '1.1',
  moduleId: 1,
  title: 'Czym jest Playwright?',
  duration: '45 min',
  description: 'Poznaj historię, architekturę i ekosystem Playwright oraz porównaj go z konkurencją',
  order: 1,
  difficulty: 'beginner',
  tags: ['wprowadzenie', 'architektura', 'porównanie', 'browser-engines', 'ekosystem'],
  content: {
    objective: `Po ukończeniu tej lekcji będziesz umiał:
- Wyjaśnić genezę i historię Playwright
- Porównać Playwright z Selenium, Cypress i Puppeteer
- Opisać architekturę client-server Playwrighta
- Zidentyfikować kluczowe cechy i możliwości narzędzia
- Rozróżnić browser engines i ich zastosowania
- Nawigować po ekosystemie narzędzi Playwright`,

    theory: `# 1.1: Czym jest Playwright?

## Historia i ewolucja

Playwright został stworzony przez zespół Microsoft, w skład którego wchodzili m.in. byli twórcy **Puppeteer** (Andrey Lushnikov, Dmitry Gozman). Historia projektu sięga 2019 roku, gdy zespół dostrzegł ograniczenia Puppeteer i postanowił stworzyć narzędzie, które:

- Działa na **wszystkich głównych przeglądarkach** (nie tylko Chromium)
- Ma **lepsze API** do testowania nowoczesnych aplikacji webowych
- Rozwiązuje problemy z **auto-waitingiem** i **izolacją testów**
- Wspiera **wiele języków programowania** (JS, TS, Python, .NET, Java)

> **Ciekawostka:** Nazwa "Playwright" nawiązuje do twórców sztuk teatralnych (\`playwright\` oznacza dramaturga). Tak jak dramaturg kontroluje aktorów na scenie, Playwright kontroluje przeglądarki.

### Timeline

| Rok | Wydarzenie |
|-----|-----------|
| 2017 | Puppeteer v1.0 (Google) |
| 2019 | Pierwsze zapowiedzi Playwright (Microsoft) |
| Stycz. 2020 | Playwright v1.0 - publiczne wydanie |
| 2020-2023 | Szybki rozwój, dodanie API testing, component testing |
| 2024 | Playwright v1.60 - dojrzałe narzędzie enterprise-ready |

## Porównanie z konkurencją

### Selenium WebDriver
**Architektura:** Klient → Driver → Browser (przez HTTP/JSON Wire Protocol)

| Cecha | Selenium | Playwright |
|-------|----------|------------|
| Cross-browser | ✅ Wszystkie | ✅ 3 silniki |
| Szybkość | 🐌 Wolniejszy | ⚡ Szybszy |
| Auto-waiting | ❌ Manualne wait-y | ✅ Wbudowany |
| Network interception | ⚠️ Przez proxy | ✅ Natywne |
| Instalacja | Skomplikowana | Prosta (jeden npm) |
| Mobile | Przez Appium | ✅ Wbudowana emulacja |
| API Testing | ❌ | ✅ |

### Cypress
Cypress działa **wewnątrz przeglądarki**, co daje szybkość ale ogranicza możliwości:

- ❌ Brak multi-tab / multi-window
- ❌ Tylko JavaScript/TypeScript
- ❌ Ograniczone cross-browser (głównie Chrome-family)
- ✅ Świetne UI do debugowania
- ✅ Łatwy start dla początkujących

### Puppeteer
Playwright jest **duchowym następcą** Puppeteer:

- ✅ **Multi-browser**: Puppeteer tylko Chromium
- ✅ **Lepsze auto-waiting**: Playwright czeka na elementy automatycznie
- ✅ **Browser contexts**: Izolacja testów bez otwierania nowych okien
- ✅ **Więcej języków**: JS, TS, Python, .NET, Java vs tylko JS/TS

## Architektura Playwright

\`\`\`
┌─────────────┐     WebSocket      ┌──────────────┐
│  Test Script │ ◄────────────────► │ Browser      │
│  (Node.js)   │                    │ Engine       │
└─────────────┘                    └──────────────┘
     Client                            Server
\`\`\`

Playwright używa **WebSocket** do komunikacji z przeglądarką, co jest szybsze niż HTTP JSON Wire Protocol używany przez Selenium.

### Auto-waiting mechanism
Playwright automatycznie czeka na:
- Elementy przed wykonaniem akcji (click, fill, etc.)
- Nawigację przed sprawdźeniem URL
- Asercje web-first (retry logic z pollingiem)

\`\`\`typescript
// ❌ Selenium - trzeba ręcznie czekać
await driver.wait(until.elementLocated(By.id('my-element')), 5000);
await driver.findElement(By.id('my-element')).click();

// ✅ Playwright - auto-waiting
await page.click('#my-element'); // Sam poczeka aż element będzie widoczny i klikalny
\`\`\`

### Browser Contexts

Browser contexts to **izolowane sesje przeglądarki** w ramach jednej instancji. Każdy context ma własne:
- Cookies i localStorage
- Sesje (możesz być zalogowany jako różni użytkownicy jednocześnie)
- Uprawnienia i geolokalizacje

\`\`\`typescript
const context1 = await browser.newContext();
const context2 = await browser.newContext();

// Dwie całkowicie niezależne sesje!
const page1 = await context1.newPage();
const page2 = await context2.newPage();
\`\`\`

## Browser engines

| Engine | Opis | Użycie |
|--------|------|--------|
| **Chromium** | Open-source podstawa Chrome i Edge | Domyślny, najszybszy |
| **Firefox** | Z patchami Playwright dla stabilności | Cross-browser testing |
| **WebKit** | Silnik Safari, ważny dla iOS | Mobile testing |

Playwright **nie używa** zainstalowanych przeglądarek - pobiera własne, zoptymalizowane build-y.

## Ekosystem i narzędzia

1. **Playwright Test** - wbudowany test runner z pełnym IDE support
2. **Playwright Inspector** - interaktywny debugger (uruchamiany przez \`PWDEBUG=1\`)
3. **Trace Viewer** - nagrywaj i odtwarzaj wykonanie testu krok po kroku
4. **Codegen** - generuj testy klikając w przeglądarce
5. **VS Code Extension** - uruchamiaj i debuguj testy z edytora

## Kluczowe cechy

- ✅ **Auto-waiting** - koniec z \`waitForSelector\` i \`sleep()\`
- ✅ **Web-first assertions** - asercje z wbudowanym retry logic
- ✅ **Network interception** - mockuj API, modyfikuj requesty
- ✅ **Multi-tab / multi-window** - pełna kontrola
- ✅ **iFrames i Shadow DOM** - natywne wsparcie
- ✅ **File uploads/downloads** - bez hacków
- ✅ **Geolocation, permissions, timezone** - testuj jak użytkownik
- ✅ **Mobile emulation** - touch events, viewport, user agent
- ✅ **API testing** - testuj API razem z UI
- ✅ **Screenshots, videos, traces** - pełna diagnostyka

## Rozdział podręcznikowy

### Wprowadzenie

Zagadnienie **Czym jest Playwright?** należy rozumieć nie jako pojedynczą technikę, lecz jako fragment większego systemu jakości. W profesjonalnym projekcie tester full stack porusza się pomiędzy wymaganiami biznesowymi, kodem aplikacji, interfejsem użytkownika, API, bazą danych, środowiskiem uruchomieniowym i procesem dostarczania. Ta lekcja mieści się w obszarze **podstaw automatyzacji Playwright**, a więc koncentruje się na fundamentach narzędzia, jego architekturze oraz świadomym przygotowaniu środowiska pracy.

Zakres lekcji można streścić następująco: Poznaj historię, architekturę i ekosystem Playwright oraz porównaj go z konkurencją.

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

test('Czym jest Playwright?: scenariusz opisany językiem domeny', async ({ page }, testInfo) => {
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
      `// Przykład: Pierwszy test Playwright
import { test, expect } from '@playwright/test';

test('weryfikacja strony głównej', async ({ page }) => {
  // Nawiguj do strony
  await page.goto('https://playwright.dev');
  
  // Sprawdź tytuł - auto-waiting zadziała!
  await expect(page).toHaveTitle(/Playwright/);
  
  // Kliknij przycisk "Get Started"
  await page.click('text=Get Started');
  
  // Sprawdź URL po nawigacji
  await expect(page).toHaveURL(/.*intro/);
});`,
      `// Przykład: Browser contexts - dwie niezależne sesje
import { test, expect } from '@playwright/test';

test('dwie niezależne sesje użytkowników', async ({ browser }) => {
  // Context dla admina
  const adminContext = await browser.newContext();
  const adminPage = await adminContext.newPage();
  
  // Context dla zwykłego użytkownika
  const userContext = await browser.newContext();
  const userPage = await userContext.newPage();
  
  // Zaloguj admina
  await adminPage.goto('https://example.com/login');
  await adminPage.fill('#username', 'admin');
  await adminPage.fill('#password', 'admin123');
  await adminPage.click('button[type="submit"]');
  
  // Zaloguj użytkownika (niezależnie, w osobnym kontekście!)
  await userPage.goto('https://example.com/login');
  await userPage.fill('#username', 'user');
  await userPage.fill('#password', 'user123');
  await userPage.click('button[type="submit"]');
  
  // Każda strona ma własne cookies i sesję!
  await expect(adminPage).toHaveTitle(/Dashboard - Admin/);
  await expect(userPage).toHaveTitle(/Dashboard - User/);
});`,
    ],

    exercises: [
      {
        id: 'ex-1.1-1',
        title: 'Analiza case study migracji z Selenium',
        description: `Wyobraź sobie, że pracujesz dla firmy e-commerce, która ma 500 testów Selenium. 
Twoim zadaniem jest przygotowanie analizy migracji do Playwright. Rozważ:
- Które testy zyskają najbardziej na auto-waitingu?
- Jak browser contexts uproszczą testy logowania?
- Oszacuj oszczędność czasu po migracji`,
        hints: [
          'Pomyśl o testach, które obecnie mają najwięcej waitów',
          'Rozważ testy wymagające wielu kont użytkowników',
          'Weź pod uwagę czas utrzymania testów vs czas wykonania',
        ],
      },
      {
        id: 'ex-1.1-2',
        title: 'Zweryfikuj zainstalowane wersje browser engines',
        description: 'Zainstaluj Playwright i sprawdź, jakie wersje Chromium, Firefox i WebKit zostały pobrane.',
        startingCode: `// Użyj npx playwright --version do sprawdźenia wersji
// Następnie sprawdź folder z przeglądarkami`,
      },
      {
        id: 'ex-1.1-3',
        title: 'Uruchom test na 3 browser engines',
        description: 'Napisz prosty test i uruchom go na wszystkich trzech silnikach. Porównaj wyniki i czasy wykonania.',
      },
      {
        id: 'ex-1.1-4',
        title: 'Eksperyment z browser contexts',
        description: 'Stwórz skrypt, który używa trzech różnych browser contexts, każdy zalogowany jako inny użytkownik.',
        startingCode: `import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch();
  
  // TODO: Stwórz 3 konteksty i zaloguj różnych użytkowników
  
  await browser.close();
})();`,
      },
      {
        id: 'ex-1.1-5',
        title: 'Analiza Trace Viewer',
        description: 'Uruchom test z trace recording (\`--trace on\`) i przeanalizuj go w Trace Viewer.',
        hints: [
          'Użyj flagi --trace on lub skonfiguruj w playwright.config.ts',
          'Uruchom npx playwright show-trace <ścieżka-do-trace.zip>',
        ],
      },
    ],

    quiz: [
      {
        id: 'q1.1-1',
        question: 'Jaka jest główna różnica architektoniczna między Selenium a Playwright?',
        options: [
          'Selenium używa WebSocket, a Playwright HTTP',
          'Playwright komunikuje się przez WebSocket bezpośrednio z silnikiem przeglądarki, Selenium przez HTTP JSON Wire Protocol z driverami',
          'Nie ma żadnej różnicy architektonicznej',
          'Playwright działa tylko w chmurze',
        ],
        correctAnswer: 1,
      },
      {
        id: 'q1.1-2',
        question: 'Co to jest browser context w Playwright?',
        options: [
          'To samo co nowa karta przeglądarki',
          'Izolowana sesja przeglądarki z własnymi cookies, localStorage i sesjami',
          'Nazwa pliku konfiguracyjnego',
          'Typ testu automatycznego',
        ],
        correctAnswer: 1,
      },
      {
        id: 'q1.1-3',
        question: 'Który z poniższych NIE jest browser engine w Playwright?',
        options: [
          'Chromium',
          'Firefox',
          'Safari (przez WebKit)',
          'Internet Explorer',
        ],
        correctAnswer: 3,
        explanation: 'Playwright wspiera Chromium, Firefox i WebKit. Internet Explorer nie jest wspierany - został zastąpiony przez Edge (który jest oparty na Chromium).',
      },
      {
        id: 'q1.1-4',
        question: 'Jak nazywa się mechanizm automatycznego oczekiwania w Playwright?',
        options: [
          'Smart Wait',
          'Fluent Wait',
          'Auto-waiting',
          'Implicit Wait',
        ],
        correctAnswer: 2,
      },
      {
        id: 'q1.1-5',
        question: 'Które z tych są zaletami Playwright nad Cypress? (wybierz wszystkie prawdziwe)',
        options: [
          'Obsługa wielu kart i okien',
          'Wsparcie dla WebKit (Safari)',
          'Działa w Node.js poza przeglądarką',
          'Wszystkie powyższe',
        ],
        correctAnswer: 3,
        explanation: 'Playwright przewyższa Cypress we wszystkich tych obszarach. Cypress działa w przeglądarce, nie obsługuje wielu kart, a jego cross-browser support jest ograniczony.',
      },
      {
        id: 'q1.1-6',
        question: 'Co to jest Playwright Test?',
        options: [
          'Zewnętrzna biblioteka do testowania',
          'Wbudowany test runner Playwrighta z pełnym wsparciem dla TypeScript, fixtures i parallel execution',
          'Nazwa formatu plików testowych',
          'Narzędzie do testowania API',
        ],
        correctAnswer: 1,
      },
      {
        id: 'q1.1-7',
        question: 'Czy Playwright może być używany do testowania API?',
        options: [
          'Nie, tylko do testowania UI',
          'Tak, Playwright ma wbudowane możliwości testowania API (request fixture)',
          'Tylko przez zewnętrzne biblioteki',
          'Tylko w wersji enterprise',
        ],
        correctAnswer: 1,
        explanation: 'Playwright ma wbudowaną fixture \`request\`, która pozwala na testowanie API bezpośrednio w testach, razem z UI testingiem.',
      },
      {
        id: 'q1.1-8',
        question: 'Czym różni się Chromium od Google Chrome?',
        options: [
          'To to samo',
          'Chromium to open-source projekt bazowy, Chrome to zbudowana na nim przeglądarka Google z dodatkowymi funkcjami (kodeki, DRM, auto-update)',
          'Chrome jest starszy',
          'Chromium działa tylko na Linuxie',
        ],
        correctAnswer: 1,
      },
      {
        id: 'q1.1-9',
        question: 'Do czego służy Playwright Codegen?',
        options: [
          'Do kompilowania testów do kodu maszynowego',
          'Do generowania kodu testów przez nagrywanie interakcji w przeglądarce',
          'Do tworzenia dokumentacji kodu',
          'Do generowania danych testowych',
        ],
        correctAnswer: 1,
      },
      {
        id: 'q1.1-10',
        question: 'Ile języków programowania oficjalnie wspiera Playwright?',
        options: ['2 (JS, Python)', '4 (JS/TS, Python, .NET, Java)', '1 (JavaScript)', '6 (wszystkie popularne)'],
        correctAnswer: 1,
        explanation: 'Playwright oficjalnie wspiera TypeScript/JavaScript, Python, .NET i Java. Wszystkie API są spójne między językami.',
      },
      {
        id: 'q1.1-11',
        question: 'Co to są web-first assertions?',
        options: [
          'Asercje które sprawdźają tylko tytuł strony',
          'Asercje z wbudowaną logiką ponawiania (retry), które czekają aż warunek zostanie spełniony',
          'Asercje które działają tylko w przeglądarce',
          'Asercje do testowania wyglądu strony',
        ],
        correctAnswer: 1,
      },
      {
        id: 'q1.1-12',
        question: 'Jak często Playwright aktualizuje browser engines?',
        options: ['Codziennie', 'Raz w roku', 'Przy każdym wydaniu Playwright (zwykle co miesiąc)', 'Nigdy'],
        correctAnswer: 2,
      },
      {
        id: 'q1.1-13',
        question: 'Jaka jest różnica między Page a BrowserContext?',
        options: [
          'Page to pojedyncza karta/okno, BrowserContext to izolowana sesja zawierająca jedną lub więcej Page',
          'To te same koncepty',
          'BrowserContext to Page z dodatkowymi funkcjami',
          'Page jest szybsze od BrowserContext',
        ],
        correctAnswer: 0,
      },
      {
        id: 'q1.1-14',
        question: 'Co robi Trace Viewer?',
        options: [
          'Pokazuje logi konsoli',
          'Umożliwia odtwarzanie wykonania testu krok po kroku z screenshotami, logami i stanem DOM (time-travel debugging)',
          'Śledzi zużycie pamięci',
          'Generuje raporty PDF',
        ],
        correctAnswer: 1,
      },
      {
        id: 'q1.1-15',
        question: 'Kiedy warto rozważyć Cypress zamiast Playwright?',
        options: [
          'Nigdy - Playwright zawsze jest lepszy',
          'Gdy zespół jest bardzo początkujący i potrzebuje prostszego narzędzia z wbudowanym UI, a cross-browser testing nie jest krytyczny',
          'Tylko do testowania API',
          'Gdy aplikacja jest napisana w React',
        ],
        correctAnswer: 1,
      },
    ],

    references: [
      {
        title: 'Playwright - Why Playwright?',
        url: 'https://playwright.dev/docs/why-playwright',
        description: 'Oficjalna strona wyjaśniająca przewagi Playwright',
      },
      {
        title: 'Playwright vs Selenium vs Cypress - Complete Comparison Guide',
        url: 'https://playwright.dev/docs/intro',
        description: 'Oficjalne porównanie narzędzi do testowania',
      },
      {
        title: 'Playwright Architecture Overview',
        url: 'https://playwright.dev/docs/library',
        description: 'Szczegóły techniczne architektury Playwright',
      },
      {
        title: 'GitHub - microsoft/playwright',
        url: 'https://github.com/microsoft/playwright',
        description: 'Repozytorium źródłowe Playwright na GitHub',
      },
    ],

    tipsAndTricks: [
      '💡 Zawsze używaj \`expect\` z Playwright zamiast standardowych asercji - mają wbudowany retry i auto-waiting.',
      '💡 Browser contexts są tańsze niż nowe instancje przeglądarki - używaj ich gdy potrzebujesz izolowanych sesji.',
      '💡 Trace Viewer to Twoje najlepsze narzędzie do debugowania - zawsze nagrywaj trace dla failed testów.',
      '💡 \`npx playwright codegen\` to szybki sposób na wygenerowanie boilerplate\'u testu.',
      '🔧 Playwright używa **własnych buildów** przeglądarek - nie musisz mieć Chrome/Firefox zainstalowanych systemowo.',
      '🔧 Komunikacja WebSocket oznacza, że Playwright działa nawet gdy przeglądarka jest w headless mode.',
    ],

    commonMistakes: [
      {
        mistake: 'Używanie Selenium-owych nawyków - manualne wait-y',
        solution: 'Zaufaj auto-waitingowi Playwrighta. Nie używaj \`page.waitForTimeout()\` ani \`page.waitForSelector()\` przed każdą akcją.',
        codeExample: `// ❌ Złe - Selenium-way
await page.waitForSelector('#button');
await page.waitForTimeout(1000);
await page.click('#button');

// ✅ Dobre - Playwright-way
await page.click('#button'); // Sam poczeka na element!`,
      },
      {
        mistake: 'Ignorowanie browser contexts - otwieranie wielu instancji przeglądarki',
        solution: 'Używaj browser contexts do izolacji testów. Są szybsze i zużywają mniej pamięci niż nowe instancje przeglądarki.',
      },
      {
        mistake: 'Zapominanie o \`await\` przy asercjach Playwright',
        solution: 'Wszystkie asercje Playwright (expect) są asynchroniczne i wymagają \`await\`. Standardowe \`expect\` z Jest nie działa poprawnie z Playwright.',
        codeExample: `// ❌ Złe
expect(page).toHaveTitle('Test');

// ✅ Dobre
await expect(page).toHaveTitle('Test');`,
      },
      {
        mistake: 'Porównywanie Playwright tylko do Puppeteer z większą liczbą przeglądarek',
        solution: 'Playwright to znacznie więcej - ma własny test runner, auto-waiting, web-first assertions, trace viewer, codegen i wielojęzyczne API.',
      },
    ],
  },
};