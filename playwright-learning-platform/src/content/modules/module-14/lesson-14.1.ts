import type { Lesson } from "../../../renderer/types";
export const lesson14_1: Lesson = {
  id: "14.1", moduleId: 14, title: "Security Testing Fundamentals", duration: "120 min",
  description: "OWASP Top 10, XSS, CSRF, SQLi, auth, security headers, cookies, CORS, dependency audit", order: 1, difficulty: "advanced",
  tags: ["security","OWASP","XSS","CSRF","SQL-injection","auth","headers","CORS"],
  content: {
    objective: `Po lekcji: testujesz authentication, authorization, security headers, cookies, CSRF, XSS, SQL injection, CORS, dependency audit.`,
    theory: `# 14.1: Security Testing Fundamentals

## OWASP Top 10 (2021)

| # | Threat |
|---|--------|
| 1 | Broken Access Control |
| 2 | Cryptographic Failures |
| 3 | Injection (SQL, XSS, Command) |
| 4 | Insecure Design |
| 5 | Security Misconfiguration |
| 6 | Vulnerable Components |
| 7 | Authentication Failures |
| 8 | Software/Data Integrity Failures |
| 9 | Logging/Monitoring Failures |
| 10 | SSRF (Server-Side Request Forgery) |

## Authentication testing

\`\`\`typescript
test('account lockout after 5 failed attempts', async ({ page }) => {
  for (let i = 0; i < 5; i++) {
    await page.getByLabel('Email').fill('user@test.pl');
    await page.getByLabel('Password').fill('wrong_pass_' + i);
    await page.getByRole('button', { name: 'Login' }).click();
  }
  // 6th attempt should be blocked
  await page.getByLabel('Email').fill('user@test.pl');
  await page.getByLabel('Password').fill('correct_pass');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.locator('.error')).toContainText('Account locked');
});
\`\`\`

## Authorization testing (privilege escalation)

\`\`\`typescript
test('user cannot access admin endpoints', async ({ request }) => {
  // Login as regular user
  const resp = await request.post('/api/login', {
    data: { email: 'user@test.pl', password: 'user123' },
  });
  const token = (await resp.json()).token;

  // Try accessing admin endpoint
  const adminResp = await request.get('/api/admin/users', {
    headers: { Authorization: 'Bearer ' + token },
  });
  expect(adminResp.status()).toBe(403); // Forbidden!
});
\`\`\`

## Security headers verification

\`\`\`typescript
test('security headers present', async ({ page }) => {
  const response = await page.goto('/');
  const headers = response?.headers() || {};

  expect(headers['content-security-policy']).toBeDefined();
  expect(headers['x-frame-options']).toBeDefined();
  expect(headers['x-content-type-options']).toBe('nosniff');
  expect(headers['strict-transport-security']).toBeDefined();
});
\`\`\`

## Cookie security

\`\`\`typescript
test('cookies have secure attributes', async ({ page }) => {
  await page.goto('/login');
  const cookies = await page.context().cookies();

  for (const cookie of cookies) {
    expect(cookie.httpOnly).toBeTruthy();
    expect(cookie.secure).toBeTruthy();
    expect(cookie.sameSite).toBe('Lax');
  }
});
\`\`\`

## CSRF token verification

\`\`\`typescript
test('form has CSRF token', async ({ page }) => {
  await page.goto('/login');
  const csrfToken = await page.locator('input[name="_csrf"]').inputValue();
  expect(csrfToken).toBeTruthy(); // Token must exist
  expect(csrfToken.length).toBeGreaterThan(20); // Reasonable length
});
\`\`\`

## Input validation (XSS prevention)

\`\`\`typescript
test('XSS payload is sanitized', async ({ page }) => {
  const xssPayload = '<script>alert("XSS")</script>';
  await page.goto('/search?q=' + encodeURIComponent(xssPayload));

  // Payload should be escaped, not executed
  const pageContent = await page.content();
  expect(pageContent).not.toContain('<script>alert');
  // Should be HTML-escaped instead
  expect(pageContent).toContain('&lt;script&gt;');
});
\`\`\`

## Dependency security

\`\`\`bash
npm audit                    # Check vulnerabilities
npm audit fix                # Auto-fix safe ones
npm audit --audit-level=high # Only high/critical
\`\`\`

## CORS testing

\`\`\`typescript
test('CORS headers for API', async ({ request }) => {
  const resp = await request.get('/api/users', {
    headers: { Origin: 'https://evil.example.com' },
  });
  const headers = resp.headers();
  // Allowed origin should NOT be evil.example.com
  expect(headers['access-control-allow-origin']).not.toBe('https://evil.example.com');
});
\`\`\`

## Rozdział podręcznikowy

### Wprowadzenie

Zagadnienie **Security Testing Fundamentals** należy rozumieć nie jako pojedynczą technikę, lecz jako fragment większego systemu jakości. W profesjonalnym projekcie tester full stack porusza się pomiędzy wymaganiami biznesowymi, kodem aplikacji, interfejsem użytkownika, API, bazą danych, środowiskiem uruchomieniowym i procesem dostarczania. Ta lekcja mieści się w obszarze **testów niefunkcjonalnych**, a więc koncentruje się na wydajności, bezpieczeństwie, dostępności, regresji wizualnej i zgodności.

Zakres lekcji można streścić następująco: OWASP Top 10, XSS, CSRF, SQLi, auth, security headers, cookies, CORS, dependency audit.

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

test('Security Testing Fundamentals: scenariusz opisany językiem domeny', async ({ page }, testInfo) => {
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
    codeExamples: [`// Account lockout test
test('lockout after 5 fails', async ({ page }) => {
  for (let i=0; i<5; i++) {
    await page.getByLabel('Password').fill('wrong');
    await page.getByRole('button',{name:'Login'}).click();
  }
  await page.getByLabel('Password').fill('correct');
  await page.getByRole('button',{name:'Login'}).click();
  await expect(page.locator('.error')).toContainText('locked');
});`,`// Security headers check
const resp = await page.goto('/');
const h = resp?.headers() || {};
expect(h['content-security-policy']).toBeDefined();
expect(h['x-frame-options']).toBeDefined();
expect(h['strict-transport-security']).toBeDefined();`],
    exercises: [{id:"ex-14-1-1",title:"Auth lockout",description:"Test."},{id:"ex-14-1-2",title:"Authorization",description:"403 check."},{id:"ex-14-1-3",title:"Security headers",description:"Verify."},{id:"ex-14-1-4",title:"Cookies",description:"HttpOnly/Secure."},{id:"ex-14-1-5",title:"CSRF token",description:"Check."},{id:"ex-14-1-6",title:"XSS sanitization",description:"Test."},{id:"ex-14-1-7",title:"CORS",description:"Origin check."},{id:"ex-14-1-8",title:"Dependencies",description:"npm audit."}],
    quiz: [{id:"q14-1-1",question:"OWASP Top 10?",options:["Nic","Top 10 web security threats","Nowy","Plugin"],correctAnswer:1},{id:"q14-1-2",question:"XSS?",options:["Nic","Cross-Site Scripting","Nowy","Plugin"],correctAnswer:1},{id:"q14-1-3",question:"CSRF?",options:["Nic","Cross-Site Request Forgery","Nowy","Plugin"],correctAnswer:1},{id:"q14-1-4",question:"CSP?",options:["Nic","Content Security Policy header","Nowy","Plugin"],correctAnswer:1},{id:"q14-1-5",question:"HttpOnly?",options:["Nic","Cookie niedostępne dla JS","Nowy","Plugin"],correctAnswer:1}],
    references: [{title:"OWASP Top 10",url:"https://owasp.org/www-project-top-ten/"},{title:"Playwright Security",url:"https://playwright.dev/docs/network"}],
    tipsAndTricks: ["Always verify security headers.","Test privilege escalation (user tries admin).","npm audit in CI pipeline.","Cookies: HttpOnly + Secure + SameSite."],
    commonMistakes: [{mistake:"Missing security headers",solution:"Add CSP, HSTS, X-Frame-Options."},{mistake:"No lockout test",solution:"Brute force vulnerability."}],
  },
};
