import type { Lesson } from "../../../renderer/types";
export const lesson14_5: Lesson = {
  id: "14.5", moduleId: 14, title: "Testowanie zgodnosci i compliance", duration: "90 min",
  description: "RODO/GDPR, cookie consent, right to erasure, WCAG 2.1/2.2 accessibility, axe-core, audit trail, data privacy (PII), PCI DSS, HTTPS enforcement",
  order: 5, difficulty: "advanced",
  tags: ["compliance", "RODO", "GDPR", "WCAG", "accessibility", "audit-trail", "PII", "PCI-DSS", "data-privacy"],
  content: {
    objective: `Po ukończeniu tej lekcji:
- Testujesz RODO/GDPR: cookie consent, right to erasure, data access
- Automatyzujesz testy dostępnosci WCAG 2.1 AA przez axe-core
- Weryfikujesz audit trail: kazda istotna akcja jest logowana
- Testujesz data privacy: PII nie wycieka, API nie zwraca nadmiarowych danych
- Sprawdzasz PCI DSS: dane kart nie trafiaja do logow, platnosci tylko HTTPS
- Rozumiesz ze compliance to feature - testujesz go jak kazdy inny`,
    theory: `# 14.5: Testowanie zgodnosci i compliance

## Dlaczego compliance testing?

Compliance to nie tylko "dokument do audytu". To realne wymagania, których niespelnienie grozi karami. RODO w Europie, WCAG w USA i EU, PCI DSS dla platnosci. **Automatyczne testy compliance to tarcza przed karami i pozwami.**

Kluczowe obszary compliance do automatyzacji:
- RODO/GDPR: zgody cookies, dostęp do danych, prawo do bycia zapomnianym
- WCAG 2.1/2.2: dostępnosc dla niepelnosprawnych
- PCI DSS: bezpieczenstwo danych platniczych
- Audit trail: logowanie wszystkich istotnych akcji
- Data residency: dane w odpowiednim regionie

## RODO/GDPR - testowanie automatyczne

### Cookie Consent Banner
\`\`\`typescript
test("RODO - cookie consent banner", async ({ page }) => {
  await page.goto("/");

  // 1. Banner musi byc widoczny przed akceptacja
  await expect(page.locator("#cookie-banner")).toBeVisible();

  // 2. Przed akceptacja - NIE powinno byc tracking cookies
  const cookiesBefore = await page.context().cookies();
  const trackingBefore = cookiesBefore.filter(c =>
    c.name.includes("_ga") || c.name.includes("_fbp")
  );
  expect(trackingBefore.length).toBe(0);

  // 3. Po odrzuceniu - tylko niezbedne cookies
  await page.click("#reject-cookies");
  const cookiesAfter = await page.context().cookies();
  expect(cookiesAfter.every(c => c.name.startsWith("essential_"))).toBe(true);
});
\`\`\`

### Prawo do bycia zapomnianym
\`\`\`typescript
test("RODO - right to erasure", async ({ request }) => {
  // 1. Stworz użytkownika
  const createResp = await request.post("/api/users", {
    data: { email: "delete-me-" + Date.now() + "@test.pl", name: "Test" },
  });
  const userId = (await createResp.json()).id;

  // 2. Zazadaj usuniecia (RODO art. 17)
  const deleteResp = await request.delete("/api/users/" + userId);
  expect(deleteResp.status()).toBe(200);

  // 3. Dane powinny byc NIEODWRACALNIE usuniete
  const getResp = await request.get("/api/users/" + userId);
  expect(getResp.status()).toBe(404);
});
\`\`\`

## WCAG - testy dostępnosci

\`\`\`typescript
import { injectAxe, checkA11y } from "axe-playwright";

test("WCAG 2.1 AA - home page", async ({ page }) => {
  await page.goto("/");
  await injectAxe(page);
  const results = await checkA11y(page, null, {
    detailedReport: true,
    detailedReportOptions: { html: true },
  });

  // Zero violations dla poziomu AA
  expect(results.violations.length).toBe(0);
});
\`\`\`

### Kluczowe testy WCAG:
\`\`\`typescript
test("WCAG - keyboard navigation", async ({ page }) => {
  await page.goto("/");

  // Tab przez wszystkie interaktywne elementy
  await page.keyboard.press("Tab");
  // Focus indicator powinien byc widoczny
  const focused = await page.evaluate(() => document.activeElement?.tagName);
  expect(focused).toBeTruthy();
});

test("WCAG - image alt texts", async ({ page }) => {
  await page.goto("/");
  const images = await page.locator("img:not([alt])").count();
  expect(images).toBe(0); // Wszystkie obrazy musza miec alt
});

test("WCAG - color contrast", async ({ page }) => {
  await page.goto("/");
  // Sprawdz czy komunikat o niskim kontrascie istnieje
  // (to wymaga narzędzia jak axe-core)
  await injectAxe(page);
  const results = await checkA11y(page);
  const contrastViolations = results.violations.filter(
    v => v.id === "color-contrast"
  );
  expect(contrastViolations.length).toBe(0);
});
\`\`\`

## Audit Trail Testing

\`\`\`typescript
test("audit trail - login event logged", async ({ page, request }) => {
  const userEmail = "audit-test-" + Date.now() + "@test.pl";

  // 1. Wykonaj akcje (login)
  await page.goto("/login");
  await page.fill("#email", userEmail);
  await page.fill("#password", "Test123!");
  await page.click("button[type=submit]");

  // 2. Sprawdz czy zdarzenie trafilo do audit log
  const auditResp = await request.get("/api/audit?userId=" + userEmail);
  const events = await auditResp.json();
  const loginEvent = events.find(e => e.action === "LOGIN");
  expect(loginEvent).toBeDefined();
  expect(loginEvent.timestamp).toBeDefined();
  expect(loginEvent.ip).toBeDefined();
});
\`\`\`

## Data Privacy Testing

\`\`\`typescript
test("PII not exposed in client-side", async ({ page }) => {
  await page.goto("/profile");

  // Sprawdz czy PII (email, phone) jest maskowane w HTML
  const html = await page.content();
  // Email nie powinien byc pelny w source
  const emailPattern = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;
  const emails = html.match(emailPattern);
  // Zadne pelne emaile w HTML source
  expect(emails || []).toHaveLength(0);
});

test("API nie zwraca nadmiarowych danych", async ({ request }) => {
  const resp = await request.get("/api/users/1");
  const user = await resp.json();

  // API NIE powinno zwracac hasla, tokenu, tajnych pol
  expect(user.password).toBeUndefined();
  expect(user.passwordHash).toBeUndefined();
  expect(user.internalNotes).toBeUndefined();
  expect(user.securityAnswers).toBeUndefined();
});
\`\`\`

## PCI DSS - testy dla platnosci

\`\`\`typescript
test("PCI DSS - no card data in logs", async ({ page }) => {
  page.on("request", (request) => {
    // Sprawdz czy dane karty NIE sa w URL (GET)
    const url = request.url();
    expect(url).not.toContain("cardNumber");
    expect(url).not.toContain("cvv");
  });

  await page.goto("/checkout");
  await page.fill("#card-number", "4111111111111111");
  await page.click("#pay");
});

test("PCI DSS - HTTPS only", async ({ page }) => {
  // Wszystkie strony platnosci musza byc HTTPS
  await page.goto("/checkout");
  const url = page.url();
  expect(url.startsWith("https://")).toBe(true);
});
\`\`\`

## Podsumowanie

Compliance testing to nie biurokracja - to ochrona przed karami i pozwami. Automatyzuj testy RODO (cookies, prawo do usuniecia), WCAG (dostępnosc), audit trail (logowanie zdarzen), data privacy (PII, nadmiarowe dane), PCI DSS (bezpieczenstwo platnosci). Compliance to feature - testuj go jak kazdy inny.

## Rozdział podręcznikowy

### Wprowadzenie

Zagadnienie **Testowanie zgodnosci i compliance** należy rozumieć nie jako pojedynczą technikę, lecz jako fragment większego systemu jakości. W profesjonalnym projekcie tester full stack porusza się pomiędzy wymaganiami biznesowymi, kodem aplikacji, interfejsem użytkownika, API, bazą danych, środowiskiem uruchomieniowym i procesem dostarczania. Ta lekcja mieści się w obszarze **testów niefunkcjonalnych**, a więc koncentruje się na wydajności, bezpieczeństwie, dostępności, regresji wizualnej i zgodności.

Zakres lekcji można streścić następująco: RODO/GDPR, cookie consent, right to erasure, WCAG 2.1/2.2 accessibility, axe-core, audit trail, data privacy (PII), PCI DSS, HTTPS enforcement.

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

test('Testowanie zgodnosci i compliance: scenariusz opisany językiem domeny', async ({ page }, testInfo) => {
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
      `// RODO cookie consent
await expect(page.locator("#cookie-banner")).toBeVisible();
// Przed akceptacja - brak tracking cookies
expect(cookies.filter(c => c.name.includes("_ga")).length).toBe(0);`,
      `// RODO right to erasure
await request.delete("/api/users/" + userId);
const getResp = await request.get("/api/users/" + userId);
expect(getResp.status()).toBe(404);`,
      `// WCAG axe-core
import { injectAxe, checkA11y } from "axe-playwright";
await injectAxe(page);
const results = await checkA11y(page, null, { detailedReport: true });
expect(results.violations.length).toBe(0);`,
      `// Data privacy - API nie zwraca hasel
const user = await (await request.get("/api/users/1")).json();
expect(user.password).toBeUndefined();
expect(user.passwordHash).toBeUndefined();`
    ],
    exercises: [
      { id: "ex-14-5-1", title: "Cookie consent", description: "Przetestuj banner cookies: przed akceptacja brak tracking, po odrzuceniu tylko essential." },
      { id: "ex-14-5-2", title: "Right to erasure", description: "Zaimplementuj test: stworz, usun, sprawdź czy 404." },
      { id: "ex-14-5-3", title: "WCAG axe-core", description: "Zainstaluj axe-playwright. Przetestuj 3 strony. Ile violations?" },
      { id: "ex-14-5-4", title: "Audit trail", description: "Sprawdz czy login, logout, delete sa logowane w audit log." },
      { id: "ex-14-5-5", title: "Data privacy", description: "Sprawdz API: czy password, token, internalNotes sa w odpowiedzi?" },
      { id: "ex-14-5-6", title: "PCI DSS", description: "Sprawdz czy checkout jest HTTPS i czy dane kart nie trafiaja do URL/logow." }
    ],
    quiz: [
      { id: "q14-5-1", question: "RODO cookie consent wymaga:", options: ["Nic", "Zgody przed tracking cookies", "Wiecej reklam", "Szybszego loadingu"], correctAnswer: 1 },
      { id: "q14-5-2", question: "Right to erasure (RODO art. 17):", options: ["Nic", "Uzytkownik moze zazadac usuniecia danych", "Firma musi trzymac dane", "Tylko dla premium"], correctAnswer: 1 },
      { id: "q14-5-3", question: "WCAG testuje:", options: ["Wydajnosc", "Dostepnosc dla niepelnosprawnych", "Bezpieczenstwo", "Szybkosc"], correctAnswer: 1 },
      { id: "q14-5-4", question: "axe-core to:", options: ["Framework testowy", "Narzedzie do testow dostępnosci", "Baza danych", "Plugin CI"], correctAnswer: 1 },
      { id: "q14-5-5", question: "PII to skrot od:", options: ["Nic", "Personally Identifiable Information", "Public Internet Interface", "Private Internal Info"], correctAnswer: 1 },
      { id: "q14-5-6", question: "Czy API powinno zwracac password?", options: ["Tak", "Nigdy", "Czasami", "Tylko admin"], correctAnswer: 1 },
      { id: "q14-5-7", question: "PCI DSS wymaga:", options: ["Nic", "HTTPS dla platnosci, brak danych kart w logach", "HTTP", "Dowolnego protokolu"], correctAnswer: 1 },
      { id: "q14-5-8", question: "Audit trail to:", options: ["Nic", "Log wszystkich istotnych akcji", "Screenshot", "Test case"], correctAnswer: 1 }
    ],
    references: [
      { title: "GDPR.eu", url: "https://gdpr.eu/" },
      { title: "WCAG 2.2", url: "https://www.w3.org/TR/WCAG22/" },
      { title: "axe-core", url: "https://github.com/dequelabs/axe-core" },
      { title: "PCI DSS", url: "https://www.pcisecuritystandards.org/" }
    ],
    tipsAndTricks: [
      "axe-core: npm i axe-playwright. 3 linie kodu = pelny audyt WCAG.",
      "Cookie consent testuj na kazdym deployu - to czesty wektor kar RODO.",
      "Audit trail: sprawdź nie tylko ze event istnieje, ale tez ze ma timestamp, IP, user.",
      "PII w HTML source to prosba o kare RODO. Regex na emaile/telefony.",
      "API: zawsze sprawdzaj ze password/token NIE sa w response.",
      "Compliance to feature. Testuj go w CI tak samo jak funkcjonalnosc."
    ],
    commonMistakes: [
      { mistake: "Brak testow RODO", solution: "Kara do 4% rocznego przychodu. Testuj cookie consent i right to erasure." },
      { mistake: "WCAG tylko recznie", solution: "Raz na rok. Automatyzuj przez axe-core przy kazdym PR." },
      { mistake: "API zwraca haslo/passwordHash", solution: "Kazdy kto ma access token widzi hasla. Nigdy nie zwracaj tajnych pol." },
      { mistake: "Brak audit trail", solution: "Nie wiesz kto co zrobil. Kazda istotna akcja musi byc logowana." }
    ],
  },
};
