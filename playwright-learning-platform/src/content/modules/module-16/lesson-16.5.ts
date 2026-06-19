import type { Lesson } from "../../../renderer/types";
export const lesson16_5: Lesson = {
  id: "16.5", moduleId: 16, title: "Testowanie integracji zewnetrznych", duration: "90 min",
  description: "Webhooks testing, file upload (single/multiple/drag-drop), payment integration (Stripe), maps, SMS (Twilio), Circuit Breaker, fallback UI, chaos testing",
  order: 5, difficulty: "advanced",
  tags: ["webhooks", "file-upload", "Stripe", "maps", "Twilio", "Circuit-Breaker", "fallback", "chaos", "integration"],
  content: {
    objective: `Po ukończeniu tej lekcji:
- Testujesz webhooki: symulacja payloadu, weryfikacja sygnatur, sprawdźanie efektu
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
3. **Contract**: sprawdźanie czy struktura odpowiedzi się zgadza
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
  await expect(page.locator("text=Przepraszamy, dane chwilowo niedostępne")).toBeVisible();
  // Aplikacja NIE powinna crashowac
  await expect(page.locator("h1")).toBeVisible();
});
\`\`\`

## Podsumowanie

Testy integracji zewnętrznych to kluczowy element strategii testowej. Mockuj zewnętrzne API dla szybkich, stabilnych testów. Testuj sandbox endpointy dla realistycznych scenariuszy. Testuj Circuit Breaker i fallback UI - awarie zewnętrznych usług to kwestia czasu, nie "czy", ale "kiedy".

## Rozdział podręcznikowy

### Wprowadzenie

Zagadnienie **Testowanie integracji zewnetrznych** należy rozumieć nie jako pojedynczą technikę, lecz jako fragment większego systemu jakości. W profesjonalnym projekcie tester full stack porusza się pomiędzy wymaganiami biznesowymi, kodem aplikacji, interfejsem użytkownika, API, bazą danych, środowiskiem uruchomieniowym i procesem dostarczania. Ta lekcja mieści się w obszarze **projektów praktycznych i tematów zaawansowanych**, a więc koncentruje się na łączeniu wiedzy w realistycznych projektach oraz obsłudze integracji zewnętrznych.

Zakres lekcji można streścić następująco: Webhooks testing, file upload (single/multiple/drag-drop), payment integration (Stripe), maps, SMS (Twilio), Circuit Breaker, fallback UI, chaos testing.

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

test('Testowanie integracji zewnetrznych: scenariusz opisany językiem domeny', async ({ page }, testInfo) => {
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
      { id: "ex-16-5-5", title: "Multiple integrations", description: "Przetestuj strone która uzywa 3+ zewnetrznych API. Zamockuj wszystkie." }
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
      "Zawsze testuj Circuit Breaker: symuluj 503 i sprawdź czy aplikacja pokazuje fallback.",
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
