import type { Lesson } from "../../../renderer/types";
export const lesson13_3: Lesson = {
  id: "13.3", moduleId: 13, title: "Strategie optymalizacji", duration: "75 min",
  description: "Measure-first principle, HTTP caching, browser pool, batching, lazy initialization, trade-off analysis, profiling tools, continuous optimization, ROI-driven approach",
  order: 3, difficulty: "advanced",
  tags: ["optimization", "caching", "pooling", "batching", "profiling", "trade-offs", "lazy-init", "measure-first"],
  content: {
    objective: `Po ukonczeniu tej lekcji:
- Stosujesz zasade measure-first: profiluj zanim optymalizujesz
- Implementujesz HTTP response caching dla powtarzalnych API calls
- Tworzysz Browser Pool by uniknac restartow przegladarki
- Uzywasz Promise.all batching zamiast sekwencyjnych requestow
- Stosujesz lazy initialization dla ciezkich zasobow
- Analizujesz trade-offy: kazda optymalizacja ma zysk I koszt
- Masz proces continuous optimization w CI`,
    theory: `# 13.3: Strategie optymalizacji

## Dlaczego optymalizacja strategiczna?

Optymalizacja bez strategii to latanie z galonem paliwa po garazu i szukanie gdzie sie wlewa. **Measure-first, optimize-second.** 80% czasu testow pochodzi z 20% testow. Znajdz te 20% - optymalizuj tylko je.

**Bledne podejscie:** "Zrobmy wszystko rownolegle, dodajmy cache, zablokujmy obrazy, sharding 16 workerow". Rezultat: skomplikowana konfiguracja, visual bugs, wysokie rachunki. Prawdziwy zysk: 20%.

**Prawidlowe podejscie:** 1. Profiluj. 2. Znajdz bottle neck. 3. Zastosuj NAJWIEKSZY zysk. 4. Powtorz. Po 3 iteracjach masz 80% zysku przy 20% wysilku.

## Measure-First Principle

\`\`\`bash
# Krok 1: Pelny profil
npx playwright test --reporter=json > profile.json

# Krok 2: Analiza - ktore testy > 10s?
cat profile.json | jq ".suites[].suites[].specs[].tests[] | {title: .title, duration: .results[0].duration}" | jq -s "sort_by(.duration) | reverse | .[0:10]"

# Krok 3: Ktora faza najdluzej?
# beforeAll / beforeEach / test / afterEach / afterAll
\`\`\`

## Caching Strategies

### HTTP Response Caching
\`\`\`typescript
const cache = new Map<string, { body: Buffer; contentType: string }>();

test("z cachowaniem API", async ({ page }) => {
  await page.route("**/api/**", async (route) => {
    const key = route.request().url();
    if (cache.has(key)) {
      const cached = cache.get(key)!;
      return route.fulfill({ body: cached.body, contentType: cached.contentType });
    }
    const response = await route.fetch();
    const body = await response.body();
    cache.set(key, { body, contentType: response.headers()["content-type"] || "application/json" });
    return route.fulfill({ response });
  });

  await page.goto("/");
  // Pierwsze ladowanie: pobiera API
  // Drugie ladowanie: z cache - natychmiast
});
\`\`\`

### Browser Pool - unikaj restartow
\`\`\`typescript
class BrowserPool {
  private browsers = new Map<string, Browser>();

  async get(type: "chromium" | "firefox" | "webkit"): Promise<Browser> {
    if (!this.browsers.has(type)) {
      const browser = await ({ chromium, firefox, webkit })[type].launch();
      this.browsers.set(type, browser);
    }
    return this.browsers.get(type)!;
  }

  async closeAll() {
    await Promise.all([...this.browsers.values()].map(b => b.close()));
  }
}
\`\`\`

## Batching i Parallel Operations

**Dlaczego?** Sekwencyjne requesty = suma czasow. Rownolegle = max czas.

\`\`\`typescript
// ZLE: Sekwencyjnie - 200ms + 150ms + 100ms = 450ms
const users = await request.get("/api/users");
const products = await request.get("/api/products");
const orders = await request.get("/api/orders");

// DOBRZE: Rownolegle - max(200ms, 150ms, 100ms) = 200ms
const [users, products, orders] = await Promise.all([
  request.get("/api/users"),
  request.get("/api/products"),
  request.get("/api/orders"),
]);
\`\`\`

## Lazy Initialization

\`\`\`typescript
// ZLE: Inicjalizacja wszystkiego w beforeAll
test.describe("admin", () => {
  let db: Database;
  let cache: Cache;
  let queue: Queue;

  test.beforeAll(async () => {
    db = await Database.connect();     // 500ms
    cache = await Cache.init();        // 200ms
    queue = await Queue.connect();     // 300ms
    // Total: 1000ms - nawet jak test nic nie uzywa!
  });

// DOBRZE: Lazy init - inicjalizuj tylko to co potrzebne
  let _db: Database;
  async function getDb() {
    if (!_db) _db = await Database.connect();
    return _db;
  }

  test("tylko cache - nie laczy z baza", async () => {
    // Nie inicjalizuje DB - oszczedza 500ms
  });
});
\`\`\`

## Trade-off Analysis

Kazda optymalizacja ma koszt. Wybieraj madrze:

| Optymalizacja | Zysk | Koszt | Kiedy stosowac |
|--------------|------|-------|---------------|
| Resource blocking | 2-3x | Visual bugs (brak obrazow) | Testy funkcjonalne, nie wizualne |
| Auth reuse | 10x | Osobna konfiguracja setup | Zawsze, gdy testy potrzebuja auth |
| Parallel workers | Nx | Wiecej RAM, test isolation | CI, suity > 20 testow |
| HTTP caching | 2-5x | Cache invalidation, complex | Testy z powtarzalnymi API calls |
| Sharding | Nx | CI cost, complexity | Suity > 100 testow |
| Lazy init | 1.5-2x | Kod mniej czytelny | beforeAll z ciezka inicjalizacja |

### Decision Framework:
1. **Zawsze stosuj**: resource blocking, auth reuse, retain-on-failure trace
2. **Stosuj gdy potrzebne**: sharding (>100 testow), HTTP caching (powtarzalne API)
3. **Stosuj ostroznie**: lazy init (tylko przy ciezkiej inicjalizacji)
4. **Unikaj**: waitForTimeout jako "optymalizacja", trace: "on", XPath

## Profiling Tools

\`\`\`bash
# Playwright built-in profiling
npx playwright test --reporter=list 2>&1 | grep -E "^\s*[0-9]+.*s$"

# Zewnetrzne narzedzia
# 1. Clinic.js - profiling Node.js
clinic doctor -- node playwright-test.js

# 2. Chrome DevTools Performance
PWDEBUG=1 npx playwright test  # Otwiera DevTools

# 3. 0x - flamegraph
npx 0x npx playwright test
\`\`\`

## Continuous Optimization - proces

\`\`\`yaml
# Dodaj do CI monitorowanie wydajnosci
jobs:
  test:
    steps:
      - run: npx playwright test
      - name: Check test duration
        run: |
          DURATION=$(jq ".duration / 1000" report.json)
          if [ "$DURATION" -gt 1800 ]; then
            echo "WARNING: test suite > 30 minutes"
          fi
\`\`\`

## Podsumowanie

Optymalizacja to proces, nie jednorazowa akcja. Measure-first, znajdz 20% testow ktore biora 80% czasu, zastosuj optymalizacje o najwiekszym ROI. Resource blocking i auth reuse to darmowe zyski - stosuj zawsze. Sharding i caching - gdy potrzebne. Pamietaj: kazda optymalizacja ma koszt. Nie optymalizuj na zapas.`,
    codeExamples: [
      `// HTTP Cache - przyspiesza powtarzalne API
const cache = new Map();
await page.route("**/api/**", async (route) => {
  const key = route.request().url();
  if (cache.has(key)) return route.fulfill({ body: cache.get(key) });
  const resp = await route.fetch();
  cache.set(key, await resp.body());
  return route.fulfill({ response: resp });
});`,
      `// Promise.all batching
const [users, products, orders] = await Promise.all([
  request.get("/api/users"),
  request.get("/api/products"),
  request.get("/api/orders"),
]);`,
      `// Lazy initialization
let _db: Database;
async function getDb() {
  if (!_db) _db = await Database.connect();
  return _db;
}`,
      `// Trade-off: Resource blocking
// Zysk: 2-3x szybciej
// Koszt: visual bugs (brak obrazow w testach)
// Stosowac: testy funkcjonalne, nie wizualne`
    ],
    exercises: [
      { id: "ex-13-3-1", title: "Measure-first", description: "Uruchom pelny profil suity. Znajdz 20% testow = 80% czasu. Ktore to testy?" },
      { id: "ex-13-3-2", title: "HTTP caching", description: "Zaimplementuj cache dla API w page.route(). Zmierz czas drugiego runu." },
      { id: "ex-13-3-3", title: "Browser Pool", description: "Stworz BrowserPool. Porownaj czas z recznym launch/close w kazdym tescie." },
      { id: "ex-13-3-4", title: "Batching", description: "Znajdz 3 sekwencyjne requesty. Zamien na Promise.all. Jaka roznica?" },
      { id: "ex-13-3-5", title: "Lazy init", description: "Znajdz beforeAll z ciezkimi zasobami. Czy wszystkie testy ich uzywaja? Zrob lazy." },
      { id: "ex-13-3-6", title: "Trade-off analysis", description: "Dla kazdej optymalizacji w Twoim projekcie: wypisz zysk i koszt. Czy warto?" }
    ],
    quiz: [
      { id: "q13-3-1", question: "Measure-first oznacza:", options: ["Optymalizuj wszystko", "Profiluj przed optymalizacja", "Nigdy nie optymalizuj", "Dodaj cache"], correctAnswer: 1 },
      { id: "q13-3-2", question: "HTTP caching daje:", options: ["Nic", "2-5x dla powtarzalnych API", "Wolniej", "Bez znaczenia"], correctAnswer: 1 },
      { id: "q13-3-3", question: "Promise.all vs sekwencyjne:", options: ["To samo", "Promise.all = max czas (szybciej)", "Wolniej", "Bez roznicy"], correctAnswer: 1 },
      { id: "q13-3-4", question: "Lazy init pomaga gdy:", options: ["Zawsze", "beforeAll inicjalizuje zasoby nieuzywane przez wszystkie testy", "Nigdy", "Na CI"], correctAnswer: 1 },
      { id: "q13-3-5", question: "Koszt resource blocking:", options: ["Nic", "Visual bugs - brak obrazow w testach", "Wolniej", "Wiecej RAM"], correctAnswer: 1 },
      { id: "q13-3-6", question: "Ktora optymalizacja zawsze stosowac?", options: ["Sharding 16", "Resource blocking + auth reuse", "Wszystkie", "Zadna"], correctAnswer: 1 },
      { id: "q13-3-7", question: "Optymalna liczba shardow to:", options: ["Zawsze 16", "4-8 dla wiekszosci suit", "Zawsze 1", "Bez limitu"], correctAnswer: 1 },
      { id: "q13-3-8", question: "Ciagla optymalizacja wymaga:", options: ["Nic", "Monitorowania w CI i alertow", "Raz na rok", "Recznego sprawdzania"], correctAnswer: 1 }
    ],
    references: [
      { title: "Playwright Performance", url: "https://playwright.dev/docs/test-parallel" },
      { title: "Chrome DevTools Performance", url: "https://developer.chrome.com/docs/devtools/performance" },
      { title: "Clinic.js", url: "https://clinicjs.org/" },
      { title: "Promise.all MDN", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/all" }
    ],
    tipsAndTricks: [
      "Measure first, optimize second. 80/20 rule.",
      "Resource blocking + auth reuse = darmowe zyski. Stosuj zawsze.",
      "Promise.all to najprostsza optymalizacja - sekwencyjne -> rownolegle.",
      "Cache dla powtarzalnych API. Nie cachuj wszystkiego - tylko stabilne endpointy.",
      "Lazy init tylko gdy beforeAll jest ciezkie. Nie komplikuj kodu bez potrzeby.",
      "Monitoruj wydajnosc w CI. Alert gdy czas > 30 min."
    ],
    commonMistakes: [
      { mistake: "Optymalizacja bez profilowania", solution: "Optymalizujesz szybkie testy. Marnujesz czas. Profiluj najpierw." },
      { mistake: "Wszystkie optymalizacje naraz", solution: "Kompleksowa konfiguracja, visual bugs, wysokie koszty. Stosuj stopniowo." },
      { mistake: "Brak trade-off analysis", solution: "Resource blocking psuje testy wizualne. Auth reuse wymaga setup. Kazda ma koszt." },
      { mistake: "Brak monitoringu w CI", solution: "Wydajnosc spada tydzien po tygodniu. Nikt nie zauwaza. Dodaj alerty." }
    ],
  },
};
