import type { Lesson } from "../../../renderer/types";
export const lesson13_2: Lesson = {
  id: "13.2", moduleId: 13, title: "Testowanie wydajnosci aplikacji", duration: "75 min",
  description: "Core Web Vitals (LCP, CLS, INP), Lighthouse CI, page load metrics, network/CPU throttling, performance budgets, Navigation Timing API, Slow 3G testing",
  order: 2, difficulty: "advanced",
  tags: ["performance", "Core-Web-Vitals", "Lighthouse", "throttling", "budgets", "LCP", "CLS", "INP"],
  content: {
    objective: `Po ukonczeniu tej lekcji:
- Mierzysz Core Web Vitals: LCP < 2.5s, CLS < 0.1, INP < 200ms
- Integrujesz Lighthouse CI z progami performance/accessibility/seo
- Mierzysz page load time przez Performance API i navigation timing
- Testujesz z network throttlingiem: Slow 3G, Fast 3G, 4G
- Ustawiasz performance budgets: rozmiar strony, liczba requestow, JS size
- Rozumiesz wplyw wydajnosci na SEO i konwersje`,
    theory: `# 13.2: Testowanie wydajnosci aplikacji

## Dlaczego testowac wydajnosc?

Wydajnosc to funkcjonalnosc. Wolna strona = porzuceni uzytkownicy. Google uzywa Core Web Vitals jako czynnika rankingowego. **Testy wydajnosciowe to nie dodatek - to koniecznosc.**

Konkretne dane: kazda dodatkowa sekunda ladowania strony to:
- 7% spadek konwersji (Amazon)
- 11% mniej odslon (BBC)
- 16% spadek satysfakcji klienta

## Core Web Vitals - trzy kluczowe metryki

### LCP (Largest Contentful Paint) - < 2.5s
**Co mierzy:** Czas do zaladowania najwiekszego elementu widocznego na ekranie. To co uzytkownik widzi jako "strona sie zaladowala".

### CLS (Cumulative Layout Shift) - < 0.1
**Co mierzy:** Niepozadane przesuniecia layoutu podczas ladowania. Przyklad: czytasz tekst, nagle wskakuje reklama i klikasz w nia zamiast w przycisk.

### INP (Interaction to Next Paint) - < 200ms
**Co mierzy:** Opóznienie miedzy interakcja uzytkownika (klik, tap) a odpowiedzia strony. Zastepuje FID (First Input Delay).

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

**Dlaczego?** 50%+ uzytkownikow mobilnych ma wolne lacze. Testy na localhost (0ms latency) nie pokazuja co czuje uzytkownik na 3G w pociagu.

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

  // Budzet: calkowity rozmiar < 2MB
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

Testy wydajnosciowe to krytyczny element quality assurance. Mierz Core Web Vitals, integruj Lighthouse CI, testuj z throttlingiem, ustawiaj performance budgets. Pamietaj: wydajnosc to funkcjonalnosc. Wolna strona to zla strona.`,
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
      { id: "ex-13-2-6", title: "Trend analysis", description: "Zbieraj metryki wydajnosci przez tydzien. Czy sa trendy? Ktore strony sie pogarszaja?" }
    ],
    quiz: [
      { id: "q13-2-1", question: "LCP powinien byc:", options: ["< 10s", "< 2.5s", "< 5s", "Bez limitu"], correctAnswer: 1 },
      { id: "q13-2-2", question: "CLS mierzy:", options: ["Czas ladowania", "Niepozadane przesuniecia layoutu", "Szybkosc serwera", "Ilosc requestow"], correctAnswer: 1 },
      { id: "q13-2-3", question: "Lighthouse dziala tylko w:", options: ["Firefox", "Chromium", "WebKit", "Wszystkich"], correctAnswer: 1 },
      { id: "q13-2-4", question: "Slow 3G latency to:", options: ["10ms", "400ms", "100ms", "1000ms"], correctAnswer: 1 },
      { id: "q13-2-5", question: "Performance budget sluzy do:", options: ["Nic", "Pilnowania rozmiaru strony", "Szybszych testow", "Deploy"], correctAnswer: 1 },
      { id: "q13-2-6", question: "TTFB oznacza:", options: ["Nic", "Time to First Byte", "Total Time", "Nic"], correctAnswer: 1 },
      { id: "q13-2-7", question: "Dlaczego throttling jest wazny?", options: ["Nie wazny", "50%+ uzytkownikow mobilnych ma wolne lacze", "Oszczedza CPU", "Estetyka"], correctAnswer: 1 },
      { id: "q13-2-8", question: "INP zastepuje:", options: ["LCP", "FID (First Input Delay)", "CLS", "TTFB"], correctAnswer: 1 }
    ],
    references: [
      { title: "Web Vitals", url: "https://web.dev/vitals/" },
      { title: "Lighthouse CI", url: "https://github.com/GoogleChrome/lighthouse-ci" },
      { title: "playwright-lighthouse", url: "https://github.com/abhinaba-ghosh/playwright-lighthouse" },
      { title: "Navigation Timing API", url: "https://developer.mozilla.org/en-US/docs/Web/API/Navigation_timing_API" }
    ],
    tipsAndTricks: [
      "Lighthouse tylko w Chromium - uzywaj test.skip() dla innych.",
      "Throttling pokazuje prawdziwy user experience - nie testuj tylko na localhost.",
      "Performance budgets jako quality gate w CI - zablokuj PR ktory psuje wydajnosc.",
      "Navigation Timing API daje rozbicie na fazy - znajdz bottle neck.",
      "CWV wplywa na SEO - Google karze wolne strony.",
      "Zbieraj metryki w czasie - trend wazniejszy niz pojedynczy pomiar."
    ],
    commonMistakes: [
      { mistake: "Testowanie tylko na localhost", solution: "0ms latency, 1Gbps. Uzytkownik ma 400ms, 500kbps. Uzywaj throttlingu." },
      { mistake: "Brak performance budgets", solution: "Strona rosnie, nikt nie pilnuje. Ustaw budzety i gate w CI." },
      { mistake: "Lighthouse tylko recznie", solution: "Raz na miesiac. Automatyzuj przez CI." },
      { mistake: "Ignorowanie CLS", solution: "Wszyscy patrza na LCP. CLS tez jest wazny - zle UX = porzuceni uzytkownicy." }
    ],
  },
};
