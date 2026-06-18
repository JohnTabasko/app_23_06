import type { Lesson } from "../../../renderer/types";
export const lesson9_4: Lesson = {
  id: "9.4", moduleId: 9, title: "Stabilnosc i niezawodnosc testow", duration: "90 min",
  description: "Deterministic tests, test independence, race conditions, retry strategy, flakiness detection, mocking external APIs, worker isolation, systematic flaky management",
  order: 4, difficulty: "intermediate",
  tags: ["stability","flaky","isolation","retry","race-condition","mocking","deterministic"],
  content: {
    objective: `Po ukonczeniu tej lekcji:
- Rozumiesz 3 glowne przyczyny flaky testow i potrafisz je eliminowac
- Tworzysz deterministyczne, niezalezne testy z wlasnymi danymi
- Zapobiegasz race conditions przez Promise.all i waitForURL
- Konfigurujesz strategie retry: CI vs lokalnie
- Wykrywasz flaky testy przez --repeat-each
- Mockujesz zewnetrzne zaleznosci dla pelnej kontroli
- Stosujesz systematyczny proces: detect -> quarantine -> fix -> verify`,
    theory: `# 9.4: Stabilnosc i niezawodnosc testow

## Dlaczego stabilnosc testow to najwazniejsza cecha?

Wyobraz sobie: przychodzisz rano, odpalasz suite testow. 3 testy czerwone. Sprawdzasz - to nie bug w aplikacji, to testy ktore "czasami nie przechodza". Tracisz 45 minut na debugowanie czegos co nie jest problemem. **To jest koszt flaky testow.**

**Cel w produkcyjnym zespole QA:** flaky rate < 2%. Powyzej 5% - zespol traci zaufanie do automatyzacji i ignoruje czerwone testy. A to oznacza ze prawdziwy bug przejdzie niezauwazony.

**Dlaczego testy sa flaky?** 3 glowne przyczyny:
1. **Zaleznosci miedzy testami** - Test B potrzebuje danych z Testu A
2. **Race conditions** - Test sprawdza stan przed jego aktualizacja
3. **Niedeterministyczne dane** - Kazdy run testu uzywa innych danych

## Test Independence - fundament stabilnosci

**Zasada nr 1:** Kazdy test tworzy wlasne dane i sprzata po sobie. Zero zaleznosci.

\`\`\`typescript
// ZLE: Test B zalezy od Testu A
let userId: string;
test("A - tworzenie uzytkownika", async () => {
  userId = await createUser({ name: "Test" });
});
test("B - usuwanie uzytkownika", async () => {
  await deleteUser(userId); // polega na tym ze A sie wykonal!
});
// Problem: A fail -> B fail (false positive).
// Problem: B uruchomione solo -> userId undefined -> crash.

// DOBRZE: Kazdy test niezalezny
test("tworzenie uzytkownika", async () => {
  const id = await createUser({ name: "User-" + Date.now() });
  await deleteUser(id); // sprzatanie wewnatrz testu
});
test("usuwanie uzytkownika", async () => {
  const id = await createUser({ name: "User-" + Date.now() });
  await deleteUser(id);
  expect(await getUser(id)).toBeNull();
});
\`\`\`

**Dlaczego to dziala?** Kazdy test mozna uruchomic solo, w dowolnej kolejnosci, na dowolnym workerze. Zero zaleznosci = zero flaky testow z tego powodu.

## Deterministyczne dane testowe

**Problem:** Test uzywa \`Date.now()\` bez seeda. Kazdy run ma inne dane. Czasami dane koliduja (unique constraint), czasami daja niespodziewane rezultaty.

\`\`\`typescript
import { faker } from "@faker-js/faker";

// Rozwiazanie 1: Faker z seedem
faker.seed(123); // Kazdy run generuje te same dane!
const user = {
  email: faker.internet.email(),
  name: faker.person.fullName(),
};
// To samo ziarno = ten sam email za kazdym razem

// Rozwiazanie 2: Unikalne, przewidywalne dane
const uniqueUser = {
  email: "test-" + Date.now() + "-" + Math.random().toString(36).slice(2) + "@test.pl",
};
// Unikalnosc gwarantowana przez timestamp + random suffix
\`\`\`

**Kiedy uzywac seeda?** Testy wizualne (screenshoty), testy z okreslonymi danymi. **Kiedy uzywac unikalnych danych?** Testy CRUD gdzie nie chcesz konfliktow z innymi workerami.

## Race Condition Prevention

Race condition to najczestsza przyczyna flaky testow w UI. Test klika przycisk i od razu sprawdza URL/stan - ale aplikacja jeszcze nie skonczyla nawigacji.

\`\`\`typescript
// ZLE: Race condition!
await page.click("button#submit");
await expect(page).toHaveURL("/dashboard"); // Moze failowac!
// Dlaczego? click() zwraca kontrole, ale nawigacja jeszcze trwa.

// DOBRZE: Promise.all - czekaj na oba jednoczesnie
await Promise.all([
  page.waitForURL("**/dashboard"),  // czekaj na URL
  page.click("button#submit"),       // kliknij
]);
// Promise.all czeka na oba - nawigacja zakonczona gdy wychodzimy

// Jeszcze lepiej: page.waitForNavigation (deprecated) -> uzywaj waitForURL
await page.click("a#logout");
await page.waitForURL("**/login", { timeout: 10000 });
\`\`\`

### Identyfikacja race conditions:
1. Test failuje tylko na CI (szybsze/szybsze maszyny)
2. Test przechodzi po dodaniu \`await page.waitForTimeout(1000)\` - ale to workaround nie fix!
3. Test failuje raz na 5-10 uruchomien

## Retry - ostatnia deska ratunku

**Filozofia:** Retry to nie rozwiazanie flaky testow. To zabezpieczenie na czas gdy szukasz root cause. Kazdy retry maskuje problem.

\`\`\`typescript
// playwright.config.ts
export default defineConfig({
  retries: process.env.CI ? 3 : 0,
  // CI: 3 prob (flaky + infra issues)
  // Lokalnie: 0 prob (test ma przechodzic zawsze)
});
\`\`\`

**Zasada retry:**
- \`retries: 0\` lokalnie - wymuszaj stabilnosc
- \`retries: 2-3\` w CI - toleruj przejsciowe problemy infra
- Maks \`retries: 3\` - wiecej maskuje prawdziwe problemy

## Flakiness Detection

\`\`\`bash
# Test repeat - uruchom test 20 razy
npx playwright test --repeat-each=20

# Tylko konkretny plik
npx playwright test tests/checkout.spec.ts --repeat-each=20

# Z flaky detection w Playwright 1.60
npx playwright test --retries=3 --repeat-each=10
# Jesli rozne statusy w 10 powtorzeniach = flaky
\`\`\`

## Mockowanie zewnetrznych zaleznosci

**Dlaczego?** Zewnetrzne API to najczestsze zrodlo flaky testow. API moze byc wolne, zwracac timeouty, miec rate limiting.

\`\`\`typescript
// Mock calej sciezki API
await page.route("**/api/external/**", (route) =>
  route.fulfill({
    status: 200,
    contentType: "application/json",
    body: JSON.stringify({ data: "mocked" }),
  })
);

// Mock z warunkiem
await page.route("**/api/users/*", (route) => {
  if (route.request().method() === "GET") {
    route.fulfill({ status: 200, body: JSON.stringify({ id: 1, name: "Test" }) });
  } else {
    route.continue(); // przepusc inne metody
  }
});
\`\`\`

## Worker-Scoped Fixtures

**Problem:** Testy w tym samym workerze dziela stan. Jeden test zmienia dane, drugi je czyta - race condition miedzy workerami.

\`\`\`typescript
// Worker-scoped fixture: wspoldzielona baza danych w obrebie workera
const test = base.extend<{}, { db: Database }>({
  db: [async ({}, use) => {
    const db = await Database.create();
    await use(db);
    await db.drop(); // sprzatanie po wszystkich testach workera
  }, { scope: "worker" }],
});
// Kazdy worker ma WLASNA baze - zero konfliktow miedzy workerami
\`\`\`

## Systematyczne podejscie do flaky testow

1. **Detect**: \`--repeat-each=20\` - potwierdz ze test jest flaky
2. **Quarantine**: Przenies do osobnej suity \`flaky.spec.ts\`, NIE usuwaj
3. **Analyze**: Trace Viewer - co sie dzieje podczas faila?
4. **Fix**: Root cause, nie workaround (nie \`waitForTimeout\`!)
5. **Verify**: \`--repeat-each=50\` - zero faili przez 50 runow
6. **Monitor**: Sledz flaky rate w dashboardzie

**Nigdy nie usuwaj flaky testu** - to ukrywanie problemu. Kazdy flaky test to albo bug w aplikacji, albo blad w tescie. Oba trzeba naprawic.

## Podsumowanie

Stabilnosc testow to nie feature - to **fundament**. Bez stabilnosci zespol traci zaufanie, ignoruje czerwone buildy, a prawdziwe bugi przedostaja sie na produkcje. Inwestuj w: niezaleznosc testow, deterministyczne dane, eliminacje race condition, mockowanie zewnetrznych API. Retry to tymczasowe zabezpieczenie, nie rozwiazanie.`,
    codeExamples: [
      `// Niezalezne testy - kazdy tworzy i sprzata wlasne dane
test("tworzenie uzytkownika", async () => {
  const id = await createUser({ name: "User-" + Date.now() });
  await deleteUser(id);
  expect(await getUser(id)).toBeNull();
});`,
      `// Race condition prevention
await Promise.all([
  page.waitForURL("**/dashboard"),
  page.click("button#submit"),
]);`,
      `// Faker z seedem - deterministyczne dane
faker.seed(123);
const user = { email: faker.internet.email(), name: faker.person.fullName() };`,
      `// Mock zewnetrznego API
await page.route("**/api/external/**", (route) =>
  route.fulfill({ status: 200, body: JSON.stringify({ data: "mocked" }) })
);`,
      `// Worker-scoped fixture - izolacja
const test = base.extend<{}, { db: Database }>({
  db: [async ({}, use) => {
    const db = await Database.create();
    await use(db);
    await db.drop();
  }, { scope: "worker" }],
});`
    ],
    exercises: [
      { id: "ex-9-4-1", title: "Identyfikacja zaleznosci", description: "Przejrzyj swoja suite testow. Znajdz 3 testy ktore sa od siebie zalezne. Przepisz je na niezalezne." },
      { id: "ex-9-4-2", title: "Race condition fix", description: "Znajdz test ktory failuje na CI ale przechodzi lokalnie. Dodaj waitForURL/Promise.all. Sprawdz przez --repeat-each=20." },
      { id: "ex-9-4-3", title: "Deterministyczne dane", description: "Dodaj faker.seed() do testow wizualnych. Porownaj screenshoty przed i po. Czy sa identyczne?" },
      { id: "ex-9-4-4", title: "Mock API", description: "Zamockuj 2 zewnetrzne API w swoich testach. Sprawdz czy testy przechodza bez internetu." },
      { id: "ex-9-4-5", title: "Flaky detection pipeline", description: "Skonfiguruj skrypt: --repeat-each=20. Dodaj do CI jako osobny krok. Monitoruj wyniki." },
      { id: "ex-9-4-6", title: "Systematyczny fix flaky", description: "Wybierz jeden flaky test. Przejdz przez proces: detect -> quarantine -> analyze -> fix -> verify (50x)." }
    ],
    quiz: [
      { id: "q9-4-1", question: "Jaka jest glowna przyczyna flaky testow?", options: ["Zly selektor", "Zaleznosci miedzy testami", "Za duzo testow", "Zla przegladarka"], correctAnswer: 1 },
      { id: "q9-4-2", question: "Jak zapobiegac race condition w nawigacji?", options: ["waitForTimeout(1000)", "Promise.all + waitForURL", "page.pause()", "Tylko click()"], correctAnswer: 1 },
      { id: "q9-4-3", question: "Faker.seed() daje nam:", options: ["Losowe dane", "Deterministyczne dane", "Szybsze testy", "Wiecej testow"], correctAnswer: 1 },
      { id: "q9-4-4", question: "Retries w CI powinny byc:", options: ["10", "2-3 maks", "0", "Bez znaczenia"], correctAnswer: 1 },
      { id: "q9-4-5", question: "Co robic z flaky testem?", options: ["Usunac", "Przeniesc do quarantine i naprawic", "Zignorowac", "Dodac retry"], correctAnswer: 1 },
      { id: "q9-4-6", question: "Dlaczego mockowac zewnetrzne API?", options: ["Zeby testy byly szybsze", "Eliminacja zewnetrznych zaleznosci", "Zeby oszczedzac", "Bez powodu"], correctAnswer: 1 },
      { id: "q9-4-7", question: "Worker-scoped fixture daje:", options: ["Nic", "Izolacje miedzy workerami", "Szybsze testy", "Wiecej testow"], correctAnswer: 1 },
      { id: "q9-4-8", question: "--repeat-each=50 sluzy do:", options: ["Przyspieszenia", "Weryfikacji fixa flaky testu", "Uruchomienia 50 testow", "Debugowania"], correctAnswer: 1 }
    ],
    references: [
      { title: "Playwright Test Retries", url: "https://playwright.dev/docs/test-retries" },
      { title: "Playwright Test Isolation", url: "https://playwright.dev/docs/test-isolation" },
      { title: "Faker.js", url: "https://fakerjs.dev/" },
      { title: "Playwright Network Mocking", url: "https://playwright.dev/docs/network" }
    ],
    tipsAndTricks: [
      "Promise.all to najbezpieczniejszy pattern na race condition.",
      "faker.seed() dla determinizmu. Testy wizualne bez seeda = 100% fail.",
      "Kazdy test tworzy wlasne dane i sprzata po sobie. Zero globalnego stanu.",
      "Retry to tymczasowe zabezpieczenie - zawsze szukaj root cause.",
      "Mockuj wszystko co jest poza Twoja kontrola: zewnetrzne API, platnosci, email.",
      "--repeat-each=50 po fixie - jesli ani razu nie failuje, flaky naprawiony."
    ],
    commonMistakes: [
      { mistake: "waitForTimeout(1000) zamiast waitForURL", solution: "To workaround, nie fix. Na wolnym CI 1s moze byc za malo. Uzywaj waitForURL." },
      { mistake: "Testy dzielace stan przez zmienne globalne", solution: "let userId poza test() - prosba o klopoty. Kazdy test ma wlasny scope." },
      { mistake: "Usuwanie flaky testow", solution: "Ukrywasz problem. Test moze wykrywac prawdziwy bug. Quarantine + fix." },
      { mistake: "Brak seeda przy testach wizualnych", solution: "Screenshoty roznia sie kazdym razem. faker.seed() to musisz miec." }
    ],
  },
};
