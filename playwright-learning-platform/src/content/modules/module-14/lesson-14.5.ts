import type { Lesson } from "../../../renderer/types";
export const lesson14_5: Lesson = {
  id: "14.5", moduleId: 14, title: "Testowanie zgodnosci i compliance", duration: "90 min",
  description: "RODO/GDPR, cookie consent, right to erasure, WCAG 2.1/2.2 accessibility, axe-core, audit trail, data privacy (PII), PCI DSS, HTTPS enforcement",
  order: 5, difficulty: "advanced",
  tags: ["compliance", "RODO", "GDPR", "WCAG", "accessibility", "audit-trail", "PII", "PCI-DSS", "data-privacy"],
  content: {
    objective: `Po ukonczeniu tej lekcji:
- Testujesz RODO/GDPR: cookie consent, right to erasure, data access
- Automatyzujesz testy dostepnosci WCAG 2.1 AA przez axe-core
- Weryfikujesz audit trail: kazda istotna akcja jest logowana
- Testujesz data privacy: PII nie wycieka, API nie zwraca nadmiarowych danych
- Sprawdzasz PCI DSS: dane kart nie trafiaja do logow, platnosci tylko HTTPS
- Rozumiesz ze compliance to feature - testujesz go jak kazdy inny`,
    theory: `# 14.5: Testowanie zgodnosci i compliance

## Dlaczego compliance testing?

Compliance to nie tylko "dokument do audytu". To realne wymagania, ktorych niespelnienie grozi karami. RODO w Europie, WCAG w USA i EU, PCI DSS dla platnosci. **Automatyczne testy compliance to tarcza przed karami i pozwami.**

Kluczowe obszary compliance do automatyzacji:
- RODO/GDPR: zgody cookies, dostep do danych, prawo do bycia zapomnianym
- WCAG 2.1/2.2: dostepnosc dla niepelnosprawnych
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
  // 1. Stworz uzytkownika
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

## WCAG - testy dostepnosci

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
  // (to wymaga narzedzia jak axe-core)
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

Compliance testing to nie biurokracja - to ochrona przed karami i pozwami. Automatyzuj testy RODO (cookies, prawo do usuniecia), WCAG (dostepnosc), audit trail (logowanie zdarzen), data privacy (PII, nadmiarowe dane), PCI DSS (bezpieczenstwo platnosci). Compliance to feature - testuj go jak kazdy inny.`,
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
      { id: "ex-14-5-2", title: "Right to erasure", description: "Zaimplementuj test: stworz, usun, sprawdz czy 404." },
      { id: "ex-14-5-3", title: "WCAG axe-core", description: "Zainstaluj axe-playwright. Przetestuj 3 strony. Ile violations?" },
      { id: "ex-14-5-4", title: "Audit trail", description: "Sprawdz czy login, logout, delete sa logowane w audit log." },
      { id: "ex-14-5-5", title: "Data privacy", description: "Sprawdz API: czy password, token, internalNotes sa w odpowiedzi?" },
      { id: "ex-14-5-6", title: "PCI DSS", description: "Sprawdz czy checkout jest HTTPS i czy dane kart nie trafiaja do URL/logow." }
    ],
    quiz: [
      { id: "q14-5-1", question: "RODO cookie consent wymaga:", options: ["Nic", "Zgody przed tracking cookies", "Wiecej reklam", "Szybszego loadingu"], correctAnswer: 1 },
      { id: "q14-5-2", question: "Right to erasure (RODO art. 17):", options: ["Nic", "Uzytkownik moze zazadac usuniecia danych", "Firma musi trzymac dane", "Tylko dla premium"], correctAnswer: 1 },
      { id: "q14-5-3", question: "WCAG testuje:", options: ["Wydajnosc", "Dostepnosc dla niepelnosprawnych", "Bezpieczenstwo", "Szybkosc"], correctAnswer: 1 },
      { id: "q14-5-4", question: "axe-core to:", options: ["Framework testowy", "Narzedzie do testow dostepnosci", "Baza danych", "Plugin CI"], correctAnswer: 1 },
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
      "Audit trail: sprawdz nie tylko ze event istnieje, ale tez ze ma timestamp, IP, user.",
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
