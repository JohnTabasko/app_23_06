import type { Lesson } from "../../../renderer/types";
export const lesson14_4: Lesson = {
  id: "14.4", moduleId: 14, title: "Podstawy testow penetracyjnych", duration: "90 min",
  description: "OWASP ZAP integration, SQL injection testing, XSS detection, security headers, authentication bypass, rate limiting, JWT storage security",
  order: 4, difficulty: "advanced",
  tags: ["penetration-testing", "OWASP-ZAP", "SQLi", "XSS", "security-headers", "authentication", "rate-limiting", "JWT"],
  content: {
    objective: `Po ukonczeniu tej lekcji:
- Integrujesz OWASP ZAP z Playwright do automatycznego skanowania
- Testujesz podstawowe wektory SQL Injection na formularzach
- Wykrywasz XSS (reflected i stored) przez page.on(\"dialog\")
- Sprawdzasz security headers: CSP, HSTS, X-Frame-Options
- Testujesz rate limiting i brute force protection
- Weryfikujesz bezpieczne przechowywanie tokenow (httpOnly cookie)`,
    theory: `# 14.4: Podstawy testow penetracyjnych

## Dlaczego testy penetracyjne w automatyzacji?

Security testing to nie tylko domena security engineerow. Tester automatyzujacy moze - i powinien - zintegrowac podstawowe testy bezpieczenstwa w CI/CD. Czekanie na roczny pentest to za wolno. Automatyczne testy security lapia podstawowe podatnosci przy kazdym PR.

Co mozesz automatyzowac:
- SQL Injection (podstawowe wektory)
- XSS (Cross-Site Scripting)
- CSRF protection
- Security headers (CSP, HSTS, X-Frame-Options)
- Authentication bypass probes
- Sensitive data exposure

Czego NIE automatyzowac: skomplikowanych atakow logicznych, zero-day research. To domena specjalistow. Ty automatyzujesz znane wektory.

## OWASP ZAP - automatyczne skanowanie

ZAP (Zed Attack Proxy) to darmowe narzedzie do automatycznego skanowania bezpieczenstwa. Mozna zintegrowac z Playwright:

\`\`\`typescript
import { execSync } from "child_process";

test("OWASP ZAP scan", async ({ page }) => {
  // Uruchom ZAP w tle (Docker)
  // docker run -d -p 8080:8080 owasp/zap2docker-stable

  // Przekieruj Playwright przez ZAP proxy
  const context = await browser.newContext({
    proxy: { server: "http://localhost:8080" },
  });
  const zapPage = await context.newPage();

  // Przejdz przez krytyczne sciezki aplikacji
  await zapPage.goto("http://app:3000/login");
  await zapPage.fill("#email", "test@test.pl");
  await zapPage.fill("#password", "Test123!");
  await zapPage.click("button[type=submit]");
  // ZAP automatycznie rejestruje wszystkie requesty
});
\`\`\`

## Testowanie SQL Injection

\`\`\`typescript
test("SQL Injection - login form", async ({ page }) => {
  const sqliVectors = [
    { email: "\' OR 1=1--", password: "any" },
    { email: "admin\'--", password: "any" },
    { email: "\' UNION SELECT null--", password: "x" },
  ];

  for (const vector of sqliVectors) {
    await page.goto("/login");
    await page.fill("#email", vector.email);
    await page.fill("#password", vector.password);
    await page.click("button[type=submit]");
    // Test powinien NIE zalogowac sie!
    await expect(page).not.toHaveURL("**/dashboard");
    await expect(page.locator(".error")).toBeVisible();
  }
});
\`\`\`

## Testowanie XSS (Cross-Site Scripting)

\`\`\`typescript
test("XSS - reflected", async ({ page }) => {
  let dialogMsg = "";
  page.on("dialog", async (dialog) => {
    dialogMsg = dialog.message();
    await dialog.dismiss();
  });

  // Proba wstrzykniencia XSS
  const xssPayload = "<img src=x onerror=alert(1)>";
  await page.goto("/search?q=" + xssPayload);
  // Czy wyswietlil sie alert? Jesli tak - XSS!
  expect(dialogMsg).toBe(""); // Brak alertu = bezpiecznie
});

test("XSS - stored", async ({ page }) => {
  const xss = "<script>document.body.innerHTML=\'HACKED\';<\/script>";
  await page.goto("/comments");
  await page.fill("#comment", xss);
  await page.click("button[type=submit]");
  await page.reload();
  await expect(page.locator("text=HACKED")).not.toBeVisible();
});
\`\`\`

## Testowanie Security Headers

\`\`\`typescript
test("security headers", async ({ page }) => {
  const response = await page.goto("/");
  const headers = response!.headers();

  expect(headers["content-security-policy"]).toBeDefined();
  expect(headers["strict-transport-security"]).toBeDefined();
  expect(headers["x-frame-options"]).toBeDefined();
  expect(headers["x-content-type-options"]).toBe("nosniff");
  expect(headers["referrer-policy"]).toBeDefined();
});
\`\`\`

## Testowanie Authentication

\`\`\`typescript
test("rate limiting - brute force protection", async ({ page }) => {
  for (let i = 0; i < 10; i++) {
    await page.goto("/login");
    await page.fill("#email", "test" + i + "@test.pl");
    await page.fill("#password", "wrong");
    await page.click("button[type=submit]");
  }
  await expect(page.locator("text=Too many attempts")).toBeVisible();
});

test("JWT token storage", async ({ page }) => {
  await page.goto("/login");
  await page.fill("#email", "user@test.pl");
  await page.fill("#password", "password");
  await page.click("button[type=submit]");

  // Token NIE powinien byc w localStorage
  const lsToken = await page.evaluate(() => localStorage.getItem("token"));
  expect(lsToken).toBeNull();

  // Token powinien byc w httpOnly cookie
  const cookies = await page.context().cookies();
  const authCookie = cookies.find(c => c.name === "token");
  expect(authCookie?.httpOnly).toBe(true);
});
\`\`\`

## Podsumowanie

Automatyczne testy bezpieczenstwa to nie zastepstwo dla pelnego pentestu - to pierwsza linia obrony. Zintegruj OWASP ZAP, testuj podstawowe wektory SQLi/XSS, sprawdzaj security headers, weryfikuj authentication. Lap podstawowe podatnosci przy kazdym PR, nie czekaj na roczny audyt.`,
    codeExamples: [
      `// SQL Injection test
const vectors = ["\' OR 1=1--", "admin\'--"];
for (const v of vectors) {
  await page.fill("#email", v);
  await page.click("button[type=submit]");
  await expect(page).not.toHaveURL("**/dashboard");
}`,
      `// XSS detection
let dialogMsg = "";
page.on("dialog", async (d) => { dialogMsg = d.message(); await d.dismiss(); });
await page.goto("/search?q=<img src=x onerror=alert(1)>");
expect(dialogMsg).toBe(""); // No alert = safe`,
      `// Security headers check
const resp = await page.goto("/");
const h = resp!.headers();
expect(h["content-security-policy"]).toBeDefined();
expect(h["strict-transport-security"]).toBeDefined();`,
      `// JWT httpOnly cookie check
const cookies = await page.context().cookies();
const token = cookies.find(c => c.name === "token");
expect(token?.httpOnly).toBe(true);`
    ],
    exercises: [
      { id: "ex-14-4-1", title: "OWASP ZAP", description: "Uruchom ZAP w Dockerze. Przekieruj Playwright przez proxy. Zeskanuj 3 strony." },
      { id: "ex-14-4-2", title: "SQL Injection", description: "Przetestuj 5 wektorow SQLi na formularzu logowania. Czy aplikacja odporna?" },
      { id: "ex-14-4-3", title: "XSS detection", description: "Przetestuj reflected XSS przez query params i stored XSS przez formularz." },
      { id: "ex-14-4-4", title: "Security headers", description: "Sprawdz 5 kluczowych naglowkow bezpieczenstwa. Ktorych brakuje?" },
      { id: "ex-14-4-5", title: "Rate limiting", description: "Wyslij 20 requestow. Czy aplikacja blokuje po 5 probach?" },
      { id: "ex-14-4-6", title: "Token storage", description: "Sprawdz czy JWT jest w httpOnly cookie (nie localStorage)." }
    ],
    quiz: [
      { id: "q14-4-1", question: "OWASP ZAP to:", options: ["Framework", "Skaner bezpieczenstwa", "Baza danych", "Plugin CI"], correctAnswer: 1 },
      { id: "q14-4-2", question: "SQLi wektor to:", options: ["Nic", "\' OR 1=1--", "SELECT *", "DELETE"], correctAnswer: 1 },
      { id: "q14-4-3", question: "Jak wykryc XSS w Playwright?", options: ["Nic", "page.on(\"dialog\")", "Console.log", "Screenshot"], correctAnswer: 1 },
      { id: "q14-4-4", question: "CSP chroni przed:", options: ["Nic", "XSS atakami", "SQLi", "CSRF"], correctAnswer: 1 },
      { id: "q14-4-5", question: "HSTS wymusza:", options: ["Nic", "HTTPS", "HTTP", "WebSocket"], correctAnswer: 1 },
      { id: "q14-4-6", question: "Rate limiting chroni przed:", options: ["Nic", "Brute force", "Szybkimi testami", "XSS"], correctAnswer: 1 },
      { id: "q14-4-7", question: "JWT w localStorage jest:", options: ["Bezpieczne", "Niebezpieczne (XSS)", "To samo co cookie", "Zawsze OK"], correctAnswer: 1 },
      { id: "q14-4-8", question: "Testy security w CI:", options: ["Raz w roku", "Przy kazdym PR", "Nigdy", "Tylko recznie"], correctAnswer: 1 }
    ],
    references: [
      { title: "OWASP ZAP", url: "https://www.zaproxy.org/" },
      { title: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/" },
      { title: "OWASP Testing Guide", url: "https://owasp.org/www-project-web-security-testing-guide/" }
    ],
    tipsAndTricks: [
      "OWASP ZAP: docker run -d -p 8080:8080 owasp/zap2docker-stable. 30 sekund setupu.",
      "Testuj SQLi/XSS przy kazdym PR - to podstawowe wektory.",
      "Security headers jako osobny test @security.",
      "httpOnly cookie dla tokenow - localStorage to prosba o XSS.",
      "Rate limiting test ostroznie - mozesz zablokowac IP testowe.",
      "Automatyczne testy security = pierwsza linia obrony."
    ],
    commonMistakes: [
      { mistake: "Brak testow security w CI", solution: "Czekanie na roczny pentest. Podstawowe wektory testuj przy kazdym PR." },
      { mistake: "JWT w localStorage", solution: "Kazdy XSS kradnie token. httpOnly cookie jest bezpieczne." },
      { mistake: "Testy security na produkcji", solution: "Nie testuj SQLi/XSS na produkcji. Uzywaj staging environment." },
      { mistake: "Brak security headers", solution: "CSP, HSTS, X-Frame-Options to podstawa. Bez nich aplikacja to latwy cel." }
    ],
  },
};
