import type { Lesson } from "../../../renderer/types";
export const lesson13_2: Lesson = {
  id: "13.2", moduleId: 13, title: "Testowanie wydajności aplikacji", duration: "75 min",
  description: "Core Web Vitals (LCP, CLS, INP), Lighthouse CI, page load metrics, network/CPU throttling, performance budgets, Navigation Timing API, Slow 3G testing",
  order: 2, difficulty: "advanced",
  tags: ["performance", "Core-Web-Vitals", "Lighthouse", "throttling", "budgets", "LCP", "CLS", "INP"],
  content: {
    objective: `Po ukończeniu tej lekcji:
- Mierzysz Core Web Vitals: LCP < 2.5s, CLS < 0.1, INP < 200ms
- Integrujesz Lighthouse CI z progami performance/accessibility/seo
- Mierzysz page load time przez Performance API i navigation timing
- Testujesz z network throttlingiem: Slow 3G, Fast 3G, 4G
- Ustawiasz performance budgets: rozmiar strony, liczba requestow, JS size
- Rozumiesz wplyw wydajności na SEO i konwersje`,
    theory: `# 13.2: Testowanie wydajności aplikacji

## Dlaczego testowac wydajność?

Wydajnosc to funkcjonalnosc. Wolna strona = porzuceni uzytkownicy. Google uzywa Core Web Vitals jako czynnika rankingowego. **Testy wydajnościowe to nie dodatek - to koniecznosc.**

Konkretne dane: kazda dodatkowa sekunda ladowania strony to:
- 7% spadek konwersji (Amazon)
- 11% mniej odslon (BBC)
- 16% spadek satysfakcji klienta

## Core Web Vitals - trzy kluczowe metryki

### LCP (Largest Contentful Paint) - < 2.5s
**Co mierzy:** Czas do zaladowania najwiekszego elementu widocznego na ekranie. To co użytkownik widzi jako "strona sie zaladowala".

### CLS (Cumulative Layout Shift) - < 0.1
**Co mierzy:** Niepozadane przesuniecia layoutu podczas ladowania. Przyklad: czytasz tekst, nagle wskakuje reklama i klikasz w nia zamiast w przycisk.

### INP (Interaction to Next Paint) - < 200ms
**Co mierzy:** Opóznienie miedzy interakcja użytkownika (klik, tap) a odpowiedzia strony. Zastepuje FID (First Input Delay).

## Pomiar CWV w Playwright

\`\`\`typescript
test("Core Web Vitals - home page", async ({ page }) => {
  await page.goto("/");

  // LCP - Largest Contentful Paint
  const lcp = await page.evaluate(() => {
    return new Promise((resolve) => {
      new PerformanceObserver((list) => {
        const entries = list.getEntries();
        resolve(entries[entries.length - 1].startTime);
      }).observe({ type: "largest-contentful-paint", buffered: true });
    });
  });
  expect(lcp).toBeLessThan(2500); // < 2.5s

  // CLS - Cumulative Layout Shift
  const cls = await page.evaluate(() => {
    return new Promise((resolve) => {
      let clsValue = 0;
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (!(entry as any).hadRecentInput) {
            clsValue += (entry as any).value;
          }
        }
        resolve(clsValue);
      }).observe({ type: "layout-shift", buffered: true });
    });
  });
  expect(cls).toBeLessThan(0.1);
});
\`\`\`

## Lighthouse CI - automatyczny audyt

\`\`\`typescript
import { playAudit } from "playwright-lighthouse";

test("Lighthouse performance audit", async ({ page, browserName }) => {
  test.skip(browserName !== "chromium", "Lighthouse only works in Chromium");

  await page.goto("/");

  await playAudit({
    page,
    port: 9222,
    thresholds: {
      performance: 90,
      accessibility: 90,
      "best-practices": 90,
      seo: 80,
    },
    reports: {
      formats: { html: true },
      name: "lighthouse-report",
    },
  });
});
\`\`\`

**Wazne:** Lighthouse dziala tylko w Chromium. Uzywaj \`test.skip()\` dla innych przegladarek.

## Page Load Measurement

\`\`\`typescript
test("page load time < 5s", async ({ page }) => {
  const start = Date.now();
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  const loadTime = Date.now() - start;
  expect(loadTime).toBeLessThan(5000);
});

// Bardziej precyzyjny pomiar z Performance API
test("navigation timing", async ({ page }) => {
  await page.goto("/");
  const timing = await page.evaluate(() => {
    const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming;
    return {
      dns: nav.domainLookupEnd - nav.domainLookupStart,
      tls: nav.connectEnd - nav.secureConnectionStart,
      ttfb: nav.responseStart - nav.requestStart,
      dom: nav.domContentLoadedEventEnd - nav.domContentLoadedEventStart,
      total: nav.loadEventEnd - nav.fetchStart,
    };
  });
  expect(timing.ttfb).toBeLessThan(800);  // Time to First Byte
  expect(timing.total).toBeLessThan(5000); // Calkowity czas
});
\`\`\`

## Network Throttling - testuj na wolnym laczu

**Dlaczego?** 50%+ użytkownikow mobilnych ma wolne lacze. Testy na localhost (0ms latency) nie pokazuja co czuje użytkownik na 3G w pociagu.

\`\`\`typescript
test("page load on Slow 3G", async ({ page }) => {
  const client = await page.context().newCDPSession(page);
  await client.send("Network.emulateNetworkConditions", {
    offline: false,
    downloadThroughput: (500 * 1024) / 8,  // 500 kbps
    uploadThroughput: (500 * 1024) / 8,    // 500 kbps
    latency: 400,                          // 400ms RTT
  });

  const start = Date.now();
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  const loadTime = Date.now() - start;

  // Na Slow 3G - akceptowalne do 15s
  expect(loadTime).toBeLessThan(15000);
});
\`\`\`

**Predefiniowane profile throttlingu:**
| Profil | Download | Upload | Latency |
|--------|----------|--------|--------|
| Slow 3G | 500 kbps | 500 kbps | 400ms |
| Fast 3G | 1.6 Mbps | 750 kbps | 150ms |
| 4G | 4 Mbps | 3 Mbps | 50ms |
| WiFi | 30 Mbps | 15 Mbps | 10ms |

## Performance Budgets

**Dlaczego?** Bez budzetu nikt nie pilnuje rozmiaru strony. Developer dodaje kolejny npm package i strona rosnie. Budzet lapie to w CI.

\`\`\`typescript
test("performance budget", async ({ page }) => {
  await page.goto("/");

  // Budzet: całkowity rozmiar < 2MB
  const resources = await page.evaluate(() =>
    performance.getEntriesByType("resource").reduce(
      (total, entry) => total + (entry as any).transferSize, 0
    )
  );
  expect(resources).toBeLessThan(2 * 1024 * 1024);

  // Budzet: liczba requestow < 50
  const requestCount = await page.evaluate(() =>
    performance.getEntriesByType("resource").length
  );
  expect(requestCount).toBeLessThan(50);

  // Budzet: maksymalny rozmiar JS < 500KB
  const jsSize = await page.evaluate(() =>
    performance.getEntriesByType("resource")
      .filter(e => e.name.endsWith(".js"))
      .reduce((t, e) => t + (e as any).transferSize, 0)
  );
  expect(jsSize).toBeLessThan(500 * 1024);
});
\`\`\`

## Podsumowanie

Testy wydajnościowe to krytyczny element quality assurance. Mierz Core Web Vitals, integruj Lighthouse CI, testuj z throttlingiem, ustawiaj performance budgets. Pamietaj: wydajność to funkcjonalnosc. Wolna strona to zla strona.

## Rozdział podręcznikowy

### Wprowadzenie

Zagadnienie **Testowanie wydajności aplikacji** należy rozumieć nie jako pojedynczą technikę, lecz jako fragment większego systemu jakości. W profesjonalnym projekcie tester full stack porusza się pomiędzy wymaganiami biznesowymi, kodem aplikacji, interfejsem użytkownika, API, bazą danych, środowiskiem uruchomieniowym i procesem dostarczania. Ta lekcja mieści się w obszarze **testów niefunkcjonalnych**, a więc koncentruje się na wydajności, bezpieczeństwie, dostępności, regresji wizualnej i zgodności.

Zakres lekcji można streścić następująco: Core Web Vitals (LCP, CLS, INP), Lighthouse CI, page load metrics, network/CPU throttling, performance budgets, Navigation Timing API, Slow 3G testing.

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

test('Testowanie wydajności aplikacji: scenariusz opisany językiem domeny', async ({ page }, testInfo) => {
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
      `// Core Web Vitals - LCP
const lcp = await page.evaluate(() => {
  return new Promise((resolve) => {
    new PerformanceObserver((list) => {
      resolve(list.getEntries().pop().startTime);
    }).observe({ type: "largest-contentful-paint", buffered: true });
  });
});
expect(lcp).toBeLessThan(2500);`,
      `// Lighthouse CI
import { playAudit } from "playwright-lighthouse";
await playAudit({
  page, port: 9222,
  thresholds: { performance: 90, accessibility: 90 },
});`,
      `// Network throttling - Slow 3G
const client = await page.context().newCDPSession(page);
await client.send("Network.emulateNetworkConditions", {
  downloadThroughput: (500 * 1024) / 8,
  uploadThroughput: (500 * 1024) / 8,
  latency: 400,
});`,
      `// Performance budget - total size < 2MB
const resources = await page.evaluate(() =>
  performance.getEntriesByType("resource")
    .reduce((t, e) => t + e.transferSize, 0)
);
expect(resources).toBeLessThan(2 * 1024 * 1024);`
    ],
    exercises: [
      { id: "ex-13-2-1", title: "Core Web Vitals", description: "Zaimplementuj pomiar LCP, CLS, INP dla swojej strony glownej. Czy spelnia progi?" },
      { id: "ex-13-2-2", title: "Lighthouse CI", description: "Zainstaluj playwright-lighthouse. Uruchom audyt z progami performance >= 90." },
      { id: "ex-13-2-3", title: "Navigation Timing", description: "Zmierz TTFB, DOM load, total load time. Ktora faza jest waskim gardlem?" },
      { id: "ex-13-2-4", title: "Throttling", description: "Przetestuj strone na Slow 3G. Czy czas ladowania jest akceptowalny?" },
      { id: "ex-13-2-5", title: "Performance budgets", description: "Ustaw budzety: 2MB total, 50 requestow, 500KB JS. Dodaj jako quality gate w CI." },
      { id: "ex-13-2-6", title: "Trend analysis", description: "Zbieraj metryki wydajności przez tydzien. Czy sa trendy? Ktore strony sie pogarszaja?" }
    ],
    quiz: [
      { id: "q13-2-1", question: "LCP powinien byc:", options: ["< 10s", "< 2.5s", "< 5s", "Bez limitu"], correctAnswer: 1 },
      { id: "q13-2-2", question: "CLS mierzy:", options: ["Czas ladowania", "Niepozadane przesuniecia layoutu", "Szybkosc serwera", "Ilosc requestow"], correctAnswer: 1 },
      { id: "q13-2-3", question: "Lighthouse dziala tylko w:", options: ["Firefox", "Chromium", "WebKit", "Wszystkich"], correctAnswer: 1 },
      { id: "q13-2-4", question: "Slow 3G latency to:", options: ["10ms", "400ms", "100ms", "1000ms"], correctAnswer: 1 },
      { id: "q13-2-5", question: "Performance budget sluzy do:", options: ["Nic", "Pilnowania rozmiaru strony", "Szybszych testow", "Deploy"], correctAnswer: 1 },
      { id: "q13-2-6", question: "TTFB oznacza:", options: ["Nic", "Time to First Byte", "Total Time", "Nic"], correctAnswer: 1 },
      { id: "q13-2-7", question: "Dlaczego throttling jest ważny?", options: ["Nie ważny", "50%+ użytkownikow mobilnych ma wolne lacze", "Oszczedza CPU", "Estetyka"], correctAnswer: 1 },
      { id: "q13-2-8", question: "INP zastepuje:", options: ["LCP", "FID (First Input Delay)", "CLS", "TTFB"], correctAnswer: 1 }
    ],
    references: [
      { title: "Web Vitals", url: "https://web.dev/vitals/" },
      { title: "Lighthouse CI", url: "https://github.com/GoogleChrome/lighthouse-ci" },
      { title: "playwright-lighthouse", url: "https://github.com/abhinaba-ghosh/playwright-lighthouse" },
      { title: "Navigation Timing API", url: "https://developer.mozilla.org/en-US/docs/Web/API/Navigation_timing_API" }
    ],
    tipsAndTricks: [
      "Lighthouse tylko w Chromium - używaj test.skip() dla innych.",
      "Throttling pokazuje prawdziwy user experience - nie testuj tylko na localhost.",
      "Performance budgets jako quality gate w CI - zablokuj PR który psuje wydajność.",
      "Navigation Timing API daje rozbicie na fazy - znajdz bottle neck.",
      "CWV wplywa na SEO - Google karze wolne strony.",
      "Zbieraj metryki w czasie - trend wazniejszy niz pojedynczy pomiar."
    ],
    commonMistakes: [
      { mistake: "Testowanie tylko na localhost", solution: "0ms latency, 1Gbps. Uzytkownik ma 400ms, 500kbps. Uzywaj throttlingu." },
      { mistake: "Brak performance budgets", solution: "Strona rosnie, nikt nie pilnuje. Ustaw budzety i gate w CI." },
      { mistake: "Lighthouse tylko recznie", solution: "Raz na miesiac. Automatyzuj przez CI." },
      { mistake: "Ignorowanie CLS", solution: "Wszyscy patrza na LCP. CLS tez jest ważny - zle UX = porzuceni uzytkownicy." }
    ],
  },
};
