import type { Lesson } from "../../../renderer/types";
export const lesson13_1: Lesson = {
  id: "13.1", moduleId: 13, title: "Wydajnosc wykonania testow", duration: "90 min",
  description: "Resource blocking, auth reuse, parallel execution, workers optimization, selector performance, trace strategy, profiling, bottleneck analysis",
  order: 1, difficulty: "advanced",
  tags: ["performance", "parallel", "resource-blocking", "auth-reuse", "workers", "selector-performance", "profiling"],
  content: {
    objective: `Po ukończeniu tej lekcji:
- Eliminujesz zbedne requesty przez resource blocking - 2-3x szybciej
- Implementujesz auth reuse - logowanie raz, uzywasz w calej suicie
- Optymalizujesz workers: CI vs lokalnie, fullyParallel
- Wybierasz najszybsze selektóry: CSS/data-testid > XPath (3x różnica)
- Konfigurujesz trace: retain-on-failure zamiast on
- Profilujesz testy: identyfikujesz bottle necki i najwolniejsze testy`,
    theory: `# 13.1: Wydajnosc wykonania testow

## Dlaczego wydajność testow ma znaczenie?

Wolne testy to **wolny feedback**. Kazda minuta krotszego pipeline to minuta szybciej dla developera. W zespole 10-osobowym, 5-minutowe przyspieszenie testow to 50 minut dziennie oszczednosci. W skali roku to **200+ godzin**.

**Cele wydajnośćiowe:**
- Smoke suite: < 5 minut
- Full regression: < 30 minut
- Pojedynczy test: < 10 sekund (idealnie < 5s)

## Resource Blocking - eliminacja zbednych requestow

**Dlaczego to dziala?** Typowa strona laduje 60-80% zasobow które nie sa potrzebne do testow: obrazy, fonty, tracking scripts, analytics. Zablokowanie ich = 2-3x szybsze testy.

\`\`\`typescript
// Blokuj wszystko co nie jest potrzebne do testow
test.use({
  // Blokuj obrazy
  route: (page) => {
    page.route("**/*.{png,jpg,jpeg,gif,svg,webp}", (route) => route.abort());
    page.route("**/*.{woff,woff2,ttf,eot}", (route) => route.abort());
    page.route("**/*.{mp4,webm,ogg}", (route) => route.abort());
    // Opcjonalnie: blokuj analytics/tracking
    page.route("**/google-analytics.com/**", (route) => route.abort());
    page.route("**/facebook.com/tr/**", (route) => route.abort());
  },
});
\`\`\`

**Kiedy NIE blokowac:**
- Testy wizualne (screenshoty) - obrazy sa potrzebne
- Testy sprawdźajace ze obrazy sie laduja
- Testy które polegaja na fontach (uklad tekstu)

### Resource blocking jako globalna konfiguracja
\`\`\`typescript
// fixtures/resource-blocking.ts
export const test = base.extend({
  page: async ({ page }, use) => {
    // Blokuj obrazy i fonty dla WSZYSTKICH testow
    await page.route("**/*.{png,jpg,gif,webp}", (route) => route.abort());
    await page.route("**/*.{woff,woff2}", (route) => route.abort());
    await use(page);
  },
});
\`\`\`

## Auth Reuse - nie loguj sie w kazdym tescie

**Problem:** 50 testow x 2 sekundy logowania = 100 sekund (1.5 min) marnowane na logowanie. Z auth reuse: logujesz sie raz, zapisujesz stan, uzywasz w 50 testach = 2 sekundy total.

\`\`\`typescript
// setup/auth.setup.ts
import { test as setup } from "@playwright/test";
setup("authenticate", async ({ page }) => {
  await page.goto("/login");
  await page.fill("#email", process.env.TEST_EMAIL!);
  await page.fill("#password", process.env.TEST_PASSWORD!);
  await page.click("button[type=submit]");
  await page.waitForURL("**/dashboard");
  await page.context().storageState({ path: "auth/state.json" });
});

// playwright.config.ts
projects: [
  { name: "setup", testMatch: /auth.setup.ts/ },
  {
    name: "chromium",
    use: { storageState: "auth/state.json" },
    dependencies: ["setup"],
  },
]
\`\`\`

**Zysk:** Logowanie 1x dla calej suity = 10-50x szybciej w zależności od liczby testow.

## Workers i Parallel Execution

\`\`\`typescript
// playwright.config.ts
export default defineConfig({
  workers: process.env.CI
    ? Math.max(require("os").cpus().length - 1, 2)
    : undefined, // Lokalnie: automatycznie
});
\`\`\`

**Zasady workerow:**
- CI: zostaw 1 CPU dla systemu. 8-core machine = 7 workerow.
- Lokalnie: \`undefined\` - Playwright sam dobiera optymalna liczbe.
- Testy z \`test.describe.serial\` nie rownolegla sie wewnatrz grupy.
- \`fullyParallel: true\` - nawet testy w roznych plikach rownolegle.

## Selector Performance

**Hierarchia szybkosci selektorow:**
| Selektor | Wzgledna szybkosc | Niezawodnosc |
|----------|-------------------|-------------|
| CSS (id, data-testid) | 1x (najszybszy) | Wysoka |
| CSS (class) | 1.2x | Srednia (zmiany CSS) |
| Text | 1.5x | Wysoka (user-facing) |
| Role | 1.5x | Najwyzsza (a11y) |
| XPath | 3x | Niska (wolny, lamliwy) |

**Rekomendacja:** data-testid dla wszystkich elementow testowych, role dla a11y, text tylko dla user-facing tekstu. Unikaj XPath.

## Trace Strategy

\`\`\`typescript
trace: "retain-on-failure", // TYLKO przy fail - oszczedza 10-30% czasu
// NIE używaj trace: "on" - ogromny overhead
\`\`\`

## Profiling - mierz zanim optymalizujesz

\`\`\`bash
# Ktore testy sa najwolniejsze?
npx playwright test --reporter=list | sort -t"(" -k2 -rn | head -20

# Szczegolowy raport czasu
npx playwright test --reporter=json > results.json
# Analizuj: które testy > 10s? Ktore fazy (beforeEach, test, afterEach) najdluzej?
\`\`\`

## Podsumowanie

Optymalizacja testow to inwestycja która zwraca sie codziennie. Resource blocking daje 2-3x, auth reuse 10x, workers Nx. Zacznij od profilowania - znajdz najwolniejsze testy. Potem zastosuj optymalizacje w kolejnosci od najwiekszego zysku: najpierw resource blocking (latwe, duzy zysk), potem auth reuse (srednie, ogromny zysk), na koncu sharding (CI only).

## Rozdział podręcznikowy

### Wprowadzenie

Zagadnienie **Wydajnosc wykonania testow** należy rozumieć nie jako pojedynczą technikę, lecz jako fragment większego systemu jakości. W profesjonalnym projekcie tester full stack porusza się pomiędzy wymaganiami biznesowymi, kodem aplikacji, interfejsem użytkownika, API, bazą danych, środowiskiem uruchomieniowym i procesem dostarczania. Ta lekcja mieści się w obszarze **testów niefunkcjonalnych**, a więc koncentruje się na wydajności, bezpieczeństwie, dostępności, regresji wizualnej i zgodności.

Zakres lekcji można streścić następująco: Resource blocking, auth reuse, parallel execution, workers optimization, selector performance, trace strategy, profiling, bottleneck analysis.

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

test('Wydajnosc wykonania testow: scenariusz opisany językiem domeny', async ({ page }, testInfo) => {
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
      `// Resource blocking - 2-3x szybciej
test.use({
  route: (page) => {
    page.route("**/*.{png,jpg,gif}", r => r.abort());
    page.route("**/*.{woff,woff2}", r => r.abort());
  },
});`,
      `// Auth reuse - storageState
// setup/auth.setup.ts
setup("auth", async ({ page }) => {
  await page.goto("/login");
  await page.fill("#email", process.env.TEST_EMAIL!);
  await page.click("button[type=submit]");
  await page.context().storageState({ path: "auth/state.json" });
});`,
      `// Workers - CI vs lokalnie
workers: process.env.CI
  ? Math.max(os.cpus().length - 1, 2)
  : undefined,`,
      `// Selector performance: CSS(1x) > Text(1.5x) > XPath(3x)
await page.locator("[data-testid=submit]").click(); // Najszybszy`,
      `// Trace: tylko przy fail
trace: "retain-on-failure", // NIE trace: "on"`
    ],
    exercises: [
      { id: "ex-13-1-1", title: "Resource blocking", description: "Dodaj resource blocking do globalnej konfiguracji. Zmierz czas 10 testow przed i po. Jaki zysk?" },
      { id: "ex-13-1-2", title: "Auth reuse", description: "Skonfiguruj auth.setup.ts. Uzyj storageState w pozostalych testach. Zmierz czas logowania przed i po." },
      { id: "ex-13-1-3", title: "Workers tuning", description: "Testuj różne wartosci workers: 1, 2, 4, 8. Znajdz optimum dla swojego CI." },
      { id: "ex-13-1-4", title: "Selector audit", description: "Sprawdz selektóry w swoich testach. Zamien XPath na data-testid. Zmierz różnice." },
      { id: "ex-13-1-5", title: "Trace strategy", description: "Zmien trace: \"on\" na \"retain-on-failure\". Zmierz różnice w czasie wykonania." },
      { id: "ex-13-1-6", title: "Profiling", description: "Uruchom profiling. Ktore 5 testow sa najwolniejsze? Ktore fazy zajmuja najwięcej czasu?" }
    ],
    quiz: [
      { id: "q13-1-1", question: "Resource blocking daje:", options: ["Nic", "2-3x szybciej", "10%", "Wolniej"], correctAnswer: 1 },
      { id: "q13-1-2", question: "Auth reuse zysk:", options: ["Nic", "10-50x szybciej (jedno logowanie)", "2x", "Bez znaczenia"], correctAnswer: 1 },
      { id: "q13-1-3", question: "Ktory selektor najszybszy?", options: ["XPath", "CSS/data-testid", "Role", "Text"], correctAnswer: 1 },
      { id: "q13-1-4", question: "trace: \"on\" vs \"retain-on-failure\":", options: ["To samo", "\"on\" ma 10-30% overhead", "\"retain\" jest wolniejszy", "Bez roznicy"], correctAnswer: 1 },
      { id: "q13-1-5", question: "Workers w CI:", options: ["Zawsze 1", "cpuCount - 1 (min 2)", "Zawsze 16", "Nie używać"], correctAnswer: 1 },
      { id: "q13-1-6", question: "Kiedy NIE blokowac obrazow?", options: ["Zawsze", "Testy wizualne/screenshot", "Nigdy", "Na CI"], correctAnswer: 1 },
      { id: "q13-1-7", question: "Cel czasu smoke suite:", options: ["60 min", "<5 minut", "30 min", "Bez limitu"], correctAnswer: 1 },
      { id: "q13-1-8", question: "Od czego zaczac optymalizacje?", options: ["Od shardingu", "Od profilowania - znajdz bottle necki", "Od auth reuse", "Od wszystkiego naraz"], correctAnswer: 1 }
    ],
    references: [
      { title: "Playwright Performance", url: "https://playwright.dev/docs/test-parallel" },
      { title: "Playwright Auth", url: "https://playwright.dev/docs/auth" },
      { title: "Playwright Network", url: "https://playwright.dev/docs/network" },
      { title: "Web Vitals", url: "https://web.dev/vitals/" }
    ],
    tipsAndTricks: [
      "Resource blocking to najlatwiejsza optymalizacja - 5 linii, 2-3x szybciej.",
      "Auth reuse: jedno logowanie dla calej suity. storageState to Twój przyjaciel.",
      "Selectory: data-testid > wszystko inne. Unikaj XPath jak ognia.",
      "trace: retain-on-failure oszczedza 10-30% czasu. \"on\" tylko do debugowania.",
      "Profiluj zanim optymalizujesz. 80/20: 20% testow = 80% czasu.",
      "Workers: local undefined (automatycznie), CI: cpuCount - 1."
    ],
    commonMistakes: [
      { mistake: "trace: \"on\" w CI", solution: "10-30% overhead. Uzywaj retain-on-failure." },
      { mistake: "XPath jako domyslny selektor", solution: "3x wolniejszy niz CSS. Uzywaj data-testid." },
      { mistake: "Logowanie w kazdym tescie", solution: "Marnujesz 2s x N testow. Auth reuse przez storageState." },
      { mistake: "Optymalizacja bez profilowania", solution: "Optymalizujesz testy które juz sa szybkie. Profiluj najpierw." }
    ],
  },
};
