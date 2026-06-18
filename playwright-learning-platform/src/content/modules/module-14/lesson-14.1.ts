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
\`\`\``,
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
    quiz: [{id:"q14-1-1",question:"OWASP Top 10?",options:["Nic","Top 10 web security threats","Nowy","Plugin"],correctAnswer:1},{id:"q14-1-2",question:"XSS?",options:["Nic","Cross-Site Scripting","Nowy","Plugin"],correctAnswer:1},{id:"q14-1-3",question:"CSRF?",options:["Nic","Cross-Site Request Forgery","Nowy","Plugin"],correctAnswer:1},{id:"q14-1-4",question:"CSP?",options:["Nic","Content Security Policy header","Nowy","Plugin"],correctAnswer:1},{id:"q14-1-5",question:"HttpOnly?",options:["Nic","Cookie niedostepne dla JS","Nowy","Plugin"],correctAnswer:1}],
    references: [{title:"OWASP Top 10",url:"https://owasp.org/www-project-top-ten/"},{title:"Playwright Security",url:"https://playwright.dev/docs/network"}],
    tipsAndTricks: ["Always verify security headers.","Test privilege escalation (user tries admin).","npm audit in CI pipeline.","Cookies: HttpOnly + Secure + SameSite."],
    commonMistakes: [{mistake:"Missing security headers",solution:"Add CSP, HSTS, X-Frame-Options."},{mistake:"No lockout test",solution:"Brute force vulnerability."}],
  },
};
