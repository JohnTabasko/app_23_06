import type { Lesson } from "../../../renderer/types";
export const lesson16_5: Lesson = {
  id: "16.5", moduleId: 16, title: "Testowanie integracji zewnetrznych", duration: "90 min",
  description: "Webhooks testing, file upload (single/multiple/drag-drop), payment integration (Stripe), maps, SMS (Twilio), Circuit Breaker, fallback UI, chaos testing",
  order: 5, difficulty: "advanced",
  tags: ["webhooks", "file-upload", "Stripe", "maps", "Twilio", "Circuit-Breaker", "fallback", "chaos", "integration"],
  content: {
    objective: `Po ukonczeniu tej lekcji:
- Testujesz webhooki: symulacja payloadu, weryfikacja sygnatur, sprawdzanie efektu
- Testujesz upload plikow: pojedynczy, wielokrotny, drag & drop, walidacja typow
- Mockujesz integracje platnosci (Stripe), mapy, SMS (Twilio)
- Testujesz Circuit Breaker: awaria zewnetrznego API → fallback UI
- Masz strategie: mock (szybko), sandbox (realistycznie), chaos (odpornosc)`,
    theory: `# 16.5: Testowanie integracji zewnętrznych

## Dlaczego testować integracje?

Każda aplikacja integruje się z zewnętrznymi usługami: płatności (Stripe, PayPal), webhooki (GitHub, Slack), upload plików (S3, Cloudinary), SMS (Twilio), mapy (Google Maps). **Awarie zewnętrznych usług to najczęstsza przyczyna incidentów produkcyjnych.** Testy integracyjne łapią problemy zanim klient.

**Strategia testowania integracji:**
1. **Mock**: izolowane testy z mockowanymi odpowiedziami - szybkie, stabilne
2. **Sandbox**: testowy endpoint zewnętrznej usługi - realistyczne, wolniejsze
3. **Contract**: sprawdzanie czy struktura odpowiedzi się zgadza
4. **Chaos**: celowe wyłączanie usług - testowanie odporności

## Testowanie Webhooków

\`\`\`typescript
test("webhook - Stripe payment success", async ({ request }) => {
  // Symuluj webhook z Stripe
  const webhookPayload = {
    type: "payment_intent.succeeded",
    data: {
      object: {
        id: "pi_123",
        amount: 5000,
        currency: "pln",
        metadata: { orderId: "ORD-123" },
      },
    },
  };

  // Wyslij webhook
  const resp = await request.post("/api/webhooks/stripe", {
    data: webhookPayload,
    headers: {
      "Stripe-Signature": generateSignature(webhookPayload),
    },
  });

  expect(resp.status()).toBe(200);

  // Sprawdz czy zamowienie zostalo zaktualizowane
  const order = await request.get("/api/orders/ORD-123");
  expect((await order.json()).status).toBe("PAID");
});
\`\`\`

## Testowanie uploadu plików

\`\`\`typescript
test("file upload - PDF", async ({ page }) => {
  await page.goto("/upload");

  // Upload pliku przez input[type=file]
  const fileInput = page.locator("input[type=file]");
  await fileInput.setInputFiles({
    name: "test.pdf",
    mimeType: "application/pdf",
    buffer: Buffer.from("fake-pdf-content"),
  });

  // Sprawdz czy plik sie zaladowal
  await expect(page.locator(".file-name")).toContainText("test.pdf");
  await expect(page.locator(".file-size")).toBeVisible();
});

test("file upload - multiple files", async ({ page }) => {
  await page.goto("/upload");

  await page.locator("input[type=file]").setInputFiles([
    { name: "doc1.pdf", mimeType: "application/pdf", buffer: Buffer.from("pdf") },
    { name: "img1.png", mimeType: "image/png", buffer: Buffer.from("png") },
  ]);

  await expect(page.locator(".file-item")).toHaveCount(2);
});
\`\`\`

## Testowanie uploadu przez drag & drop

\`\`\`typescript
test("drag & drop file upload", async ({ page }) => {
  await page.goto("/upload");

  // Symuluj drag & drop
  const dropZone = page.locator(".drop-zone");

  await dropZone.dispatchEvent("dragover", {
    dataTransfer: await createDataTransfer([
      { name: "photo.jpg", mimeType: "image/jpeg", buffer: Buffer.from("jpg") },
    ]),
  });

  await expect(page.locator(".upload-progress")).toBeVisible();
});
\`\`\`

## Testowanie integracji z płatnościami (Stripe)

\`\`\`typescript
test("Stripe Checkout - mock", async ({ page }) => {
  // Mockuj Stripe.js
  await page.route("https://js.stripe.com/**", (route) =>
    route.fulfill({ status: 200, body: "window.Stripe = () => ({ redirectToCheckout: () => Promise.resolve({}) })" })
  );

  await page.goto("/checkout");
  await page.click("#pay");

  // Sprawdz czy przekierowuje do /success
  await expect(page).toHaveURL("**/success");
});
\`\`\`

## Testowanie integracji z mapami

\`\`\`typescript
test("map - marker appears", async ({ page }) => {
  // Mockuj Google Maps API
  await page.route("https://maps.googleapis.com/**", (route) =>
    route.fulfill({ status: 200, body: JSON.stringify({ results: [] }) })
  );

  await page.goto("/locations");

  // Sprawdz czy mapa sie renderuje
  await expect(page.locator(".map-container")).toBeVisible();
  await expect(page.locator(".marker")).toHaveCount(5);
});
\`\`\`

## Testowanie integracji SMS (Twilio)

\`\`\`typescript
test("SMS - verification code sent", async ({ page, request }) => {
  // Mockuj Twilio API
  await page.route("**/api.twilio.com/**", (route) =>
    route.fulfill({
      status: 201,
      body: JSON.stringify({ sid: "SM123", status: "sent" }),
    })
  );

  await page.goto("/verify-phone");
  await page.fill("#phone", "+48123456789");
  await page.click("#send-code");

  await expect(page.locator("text=Kod wyslany")).toBeVisible();
  await expect(page.locator("#code-input")).toBeVisible();
});
\`\`\`

## Circuit Breaker - testowanie odporności

\`\`\`typescript
test("circuit breaker - external API down", async ({ page }) => {
  // Symuluj awarie zewnetrznego API
  await page.route("**/external-api/**", (route) =>
    route.fulfill({ status: 503, body: "Service Unavailable" })
  );

  await page.goto("/dashboard");

  // Aplikacja powinna pokazac fallback UI
  await expect(page.locator(".fallback-message")).toBeVisible();
  await expect(page.locator("text=Przepraszamy, dane chwilowo niedostepne")).toBeVisible();
  // Aplikacja NIE powinna crashowac
  await expect(page.locator("h1")).toBeVisible();
});
\`\`\`

## Podsumowanie

Testy integracji zewnętrznych to kluczowy element strategii testowej. Mockuj zewnętrzne API dla szybkich, stabilnych testów. Testuj sandbox endpointy dla realistycznych scenariuszy. Testuj Circuit Breaker i fallback UI - awarie zewnętrznych usług to kwestia czasu, nie "czy", ale "kiedy".`,
    codeExamples: [
      `// Webhook testing
const resp = await request.post("/api/webhooks/stripe", {
  data: { type: "payment_intent.succeeded", data: { object: { id: "pi_123", amount: 5000 } } },
});
expect(resp.status()).toBe(200);`,
      `// File upload
await page.locator("input[type=file]").setInputFiles({
  name: "test.pdf", mimeType: "application/pdf", buffer: Buffer.from("pdf")
});
await expect(page.locator(".file-name")).toContainText("test.pdf");`,
      `// Circuit Breaker - test fallback
await page.route("**/external-api/**", r => r.fulfill({ status: 503 }));
await page.goto("/dashboard");
await expect(page.locator(".fallback-message")).toBeVisible();`,
      `// Stripe mock
await page.route("https://js.stripe.com/**", r =>
  r.fulfill({ status: 200, body: "window.Stripe = () => ({ ... })" })
);`
    ],
    exercises: [
      { id: "ex-16-5-1", title: "Webhook test", description: "Zasymuluj webhook z zewnetrznej uslugi. Sprawdz czy aplikacja poprawnie go przetwarza." },
      { id: "ex-16-5-2", title: "File upload", description: "Przetestuj upload: pojedynczy plik, wiele plikow, drag & drop." },
      { id: "ex-16-5-3", title: "Stripe mock", description: "Zamockuj Stripe.js. Przetestuj flow platnosci od klikniecia do success page." },
      { id: "ex-16-5-4", title: "Circuit Breaker", description: "Zasymuluj awarie zewnetrznego API. Czy aplikacja pokazuje fallback UI?" },
      { id: "ex-16-5-5", title: "Multiple integrations", description: "Przetestuj strone ktora uzywa 3+ zewnetrznych API. Zamockuj wszystkie." }
    ],
    quiz: [
      { id: "q16-5-1", question: "Webhook to:", options: ["HTTP request", "Asynchroniczne powiadomienie z zewnetrznej uslugi", "Baza danych", "Plik"], correctAnswer: 1 },
      { id: "q16-5-2", question: "setInputFiles() sluzy do:", options: ["Nic", "Uploadu plikow w tescie", "Nawigacji", "Logowania"], correctAnswer: 1 },
      { id: "q16-5-3", question: "Circuit Breaker chroni przed:", options: ["Nic", "Kaskadowymi awariami gdy zewnetrzne API nie dziala", "Szybkimi testami", "XSS"], correctAnswer: 1 },
      { id: "q16-5-4", question: "Jak mockowac Stripe?", options: ["Nie da sie", "page.route() na js.stripe.com", "Recznie", "Brak"], correctAnswer: 1 },
      { id: "q16-5-5", question: "Co robic gdy zewnetrzne API nie dziala?", options: ["Crash", "Pokazac fallback UI", "Nic", "Zamknac"], correctAnswer: 1 },
      { id: "q16-5-6", question: "Sandbox vs mock - co bardziej realistyczne?", options: ["Mock", "Sandbox (testowy endpoint uslugi)", "To samo", "Zaden"], correctAnswer: 1 }
    ],
    references: [
      { title: "Playwright Network Mocking", url: "https://playwright.dev/docs/network" },
      { title: "Playwright File Upload", url: "https://playwright.dev/docs/input#upload-files" },
      { title: "Stripe Webhooks", url: "https://stripe.com/docs/webhooks" },
      { title: "Circuit Breaker Pattern", url: "https://learn.microsoft.com/en-us/azure/architecture/patterns/circuit-breaker" }
    ],
    tipsAndTricks: [
      "Mockuj zewnetrzne API przez page.route() - szybkie, stabilne, niezalezne od internetu.",
      "Zawsze testuj Circuit Breaker: symuluj 503 i sprawdz czy aplikacja pokazuje fallback.",
      "Webhooki testuj przez POST na endpoint webhooka z poprawnym payloadem.",
      "Upload plikow: setInputFiles() dla input[type=file], dispatchEvent dla drag & drop.",
      "Sandbox endpointy zewnetrznych uslug testuj osobno - sa wolniejsze ale realistyczne."
    ],
    commonMistakes: [
      { mistake: "Brak testow Circuit Breaker", solution: "Aplikacja crashuje gdy zewnetrzne API nie dziala. Testuj fallback UI." },
      { mistake: "Testowanie zewnetrznych API bez mockow", solution: "Testy sa wolne i niestabilne. Mockuj dla szybkosci, sandbox dla realizmu." },
      { mistake: "Brak testow webhookow", solution: "Webhook to krytyczna sciezka (platnosci, notyfikacje). Testuj payload i sygnatury." }
    ],
  },
};
