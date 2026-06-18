import type { Lesson } from "../../../renderer/types";
export const lesson16_3: Lesson = {
  id: "16.3", moduleId: 16, title: "Testowanie WebSocket i SSE", duration: "75 min",
  description: "WebSocket testing, SSE (Server-Sent Events), CDP monitoring, reconnection testing, multi-user scenarios, real-time communication, page.evaluate WebSocket",
  order: 3, difficulty: "advanced",
  tags: ["WebSocket", "SSE", "real-time", "CDP", "reconnection", "multi-user", "chat", "notifications"],
  content: {
    objective: `Po ukonczeniu tej lekcji:
- Testujesz WebSocket: polaczenie, wysylanie/odbieranie wiadomosci
- Monitorujesz WebSocket ramki przez Chrome DevTools Protocol (CDP)
- Testujesz SSE (Server-Sent Events): notyfikacje, event stream
- Testujesz reconnection: rozlaczenie → automatyczne ponowne polaczenie
- Testujesz scenariusze multi-user z wieloma page
- Rozumiesz ograniczenia Playwright dla WebSocket i jak je omijac`,
    theory: `# 16.3: Testowanie WebSocket i SSE

## Dlaczego testować komunikację czasu rzeczywistego?

Aplikacje real-time są wszędzie: chat, notyfikacje, live dashboardy, collaborative editing, gry online, tickery giełdowe. **Tradycyjne testy HTTP nie pokrywają komunikacji dwukierunkowej.** WebSocket i Server-Sent Events (SSE) wymagają osobnego podejścia.

**Co może pójść źle:**
- WebSocket nie łączy się (zły URL, brak autoryzacji)
- Wiadomości nie docierają (kolejka, timeout)
- Reconnection nie działa (utrata połaczenia)
- Kolejność wiadomości jest niepoprawna
- Rate limiting nie działa
- Multi-user: czy user A widzi wiadomości usera B?

## WebSocket Testing przez page.route()

Playwright nie ma natywnego WebSocket API, ale możesz nasłuchiwać zdarzeń:

\`\`\`typescript
test("WebSocket - chat message send/receive", async ({ page }) => {
  const wsMessages: string[] = [];

  // Nasluchuj WebSocket (przez window)
  await page.evaluate(() => {
    const ws = new WebSocket("ws://localhost:3001/ws");
    ws.onmessage = (event) => {
      (window as any).__wsMessages.push(event.data);
    };
    (window as any).__wsMessages = [];
  });

  // Wyslij wiadomosc
  await page.fill("#chat-input", "Hello!");
  await page.click("#send");

  // Sprawdz czy wiadomosc dotarla
  await expect(async () => {
    const msgs = await page.evaluate(() => (window as any).__wsMessages);
    expect(msgs).toContain("Hello!");
  }).toPass({ timeout: 5000 });
});
\`\`\`

## Monitorowanie WebSocket przez CDP

\`\`\`typescript
test("WebSocket - monitor przez CDP", async ({ page }) => {
  const client = await page.context().newCDPSession(page);
  const frames: any[] = [];

  // Nasluchuj wszystkich WebSocket ramek
  await client.send("Network.enable");
  client.on("Network.webSocketFrameSent", (frame) => {
    frames.push({ direction: "sent", data: frame.response.payloadData });
  });
  client.on("Network.webSocketFrameReceived", (frame) => {
    frames.push({ direction: "received", data: frame.response.payloadData });
  });

  await page.goto("/chat");
  await page.fill("#message", "CDP test");
  await page.click("#send");

  // Sprawdz czy ramka zostala wyslana
  const sent = frames.find(f => f.direction === "sent");
  expect(sent).toBeDefined();
  expect(sent.data).toContain("CDP test");
});
\`\`\`

## SSE (Server-Sent Events) Testing

\`\`\`typescript
test("SSE - notifications received", async ({ page }) => {
  const events: string[] = [];

  // Nasluchuj SSE
  await page.evaluate(() => {
    const evtSource = new EventSource("/api/events");

    evtSource.onmessage = (event) => {
      (window as any).__sseEvents.push(event.data);
    };
    (window as any).__sseEvents = [];
  });

  // Wyzwol zdarzenie (np. przez REST API)
  await page.request.post("/api/notify", {
    data: { userId: 1, message: "Nowa wiadomosc" },
  });

  // Sprawdz czy SSE dostarczyl zdarzenie
  await expect(async () => {
    const evts = await page.evaluate(() => (window as any).__sseEvents);
    expect(evts.length).toBeGreaterThan(0);
  }).toPass({ timeout: 5000 });
});
\`\`\`

## Testowanie reconnection

\`\`\`typescript
test("WebSocket - reconnection", async ({ page }) => {
  // Polacz
  await page.evaluate(() => {
    (window as any).__ws = new WebSocket("ws://localhost:3001/ws");
    (window as any).__reconnectCount = 0;
    (window as any).__ws.onclose = () => {
      setTimeout(() => {
        (window as any).__ws = new WebSocket("ws://localhost:3001/ws");
        (window as any).__reconnectCount++;
      }, 100);
    };
  });

  // Zamknij polaczenie
  await page.evaluate(() => (window as any).__ws.close());

  // Sprawdz czy nastapila rekonekcja
  await expect(async () => {
    const count = await page.evaluate(() => (window as any).__reconnectCount);
    expect(count).toBe(1);
  }).toPass({ timeout: 2000 });
});
\`\`\`

## Testowanie wielu użytkowników (multi-user)

\`\`\`typescript
test("WebSocket - multi user chat", async ({ browser }) => {
  const alice = await browser.newPage();
  const bob = await browser.newPage();

  // Alice loguje sie i wchodzi na chat
  await alice.goto("/login");
  await alice.fill("#email", "alice@test.pl");
  await alice.fill("#password", "pass");
  await alice.click("button[type=submit]");
  await alice.goto("/chat");

  // Bob loguje sie
  await bob.goto("/login");
  await bob.fill("#email", "bob@test.pl");
  await bob.fill("#password", "pass");
  await bob.click("button[type=submit]");
  await bob.goto("/chat");

  // Alice wysyla wiadomosc
  await alice.fill("#chat-input", "Czesc Bob!");
  await alice.click("#send");

  // Bob powinien zobaczyc wiadomosc Alice
  await expect(bob.locator(".message")).toContainText("Czesc Bob!");
});
\`\`\`

## Podsumowanie

WebSocket i SSE to kluczowe technologie w nowoczesnych aplikacjach. Testuj je przez page.evaluate() do tworzenia połaczeń i nasłuchiwania, CDP do monitorowania ramek, wielu stron (browser.newPage()) do testow multi-user. Pamiętaj o reconnection, kolejności wiadomości i izolacji między użytkownikami.`,
    codeExamples: [
      `// WebSocket przez page.evaluate
await page.evaluate(() => {
  const ws = new WebSocket("ws://localhost:3001/ws");
  ws.onmessage = (e) => (window as any).__msgs.push(e.data);
  (window as any).__msgs = [];
});`,
      `// CDP WebSocket monitoring
const client = await page.context().newCDPSession(page);
await client.send("Network.enable");
client.on("Network.webSocketFrameReceived", (f) => {
  console.log("WS frame:", f.response.payloadData);
});`,
      `// Multi-user WebSocket
const alice = await browser.newPage();
const bob = await browser.newPage();
await alice.fill("#chat", "Hello Bob!");
await alice.click("#send");
await expect(bob.locator(".message")).toContainText("Hello Bob!");`,
      `// SSE testing
await page.evaluate(() => {
  const src = new EventSource("/api/events");
  src.onmessage = (e) => (window as any).__events.push(e.data);
});`
    ],
    exercises: [
      { id: "ex-16-3-1", title: "WebSocket send/receive", description: "Stworz test WebSocket: polacz, wyslij wiadomosc, sprawdz czy dotarla." },
      { id: "ex-16-3-2", title: "CDP monitoring", description: "Monitoruj WS ramki przez CDP. Zapisz wszystkie sent/received frames." },
      { id: "ex-16-3-3", title: "SSE testing", description: "Przetestuj SSE: wyzwol zdarzenie przez REST, sprawdz czy SSE dostarczyl." },
      { id: "ex-16-3-4", title: "Reconnection", description: "Przetestuj reconnect: zamknij WS, sprawdz czy automatycznie sie polaczyl." },
      { id: "ex-16-3-5", title: "Multi-user chat", description: "Przetestuj chat z 2 uzytkownikami na 2 stronach. Czy wiadomosci docieraja?" }
    ],
    quiz: [
      { id: "q16-3-1", question: "WebSocket to:", options: ["HTTP request", "Polaczenie dwukierunkowe", "Baza danych", "Plik"], correctAnswer: 1 },
      { id: "q16-3-2", question: "SSE oznacza:", options: ["Nic", "Server-Sent Events", "Simple Server", "None"], correctAnswer: 1 },
      { id: "q16-3-3", question: "CDP sluzy do:", options: ["Nic", "Monitorowania WebSocket ramek", "Testowania", "Logowania"], correctAnswer: 1 },
      { id: "q16-3-4", question: "Jak testowac multi-user?", options: ["Nic", "browser.newPage() dla kazdego uzytkownika", "Jeden page", "Nie da sie"], correctAnswer: 1 },
      { id: "q16-3-5", question: "Co testowac w WebSocket?", options: ["Nic", "Polaczenie, wiadomosci, reconnection", "Tylko laczenie", "Tylko rozlaczanie"], correctAnswer: 1 },
      { id: "q16-3-6", question: "toPass() sluzy do:", options: ["Nic", "Czekania az warunek spelniony (retry)", "Szybszych testow", "Mniej kodu"], correctAnswer: 1 }
    ],
    references: [
      { title: "Playwright CDP", url: "https://playwright.dev/docs/api/class-cdpsession" },
      { title: "WebSocket API", url: "https://developer.mozilla.org/en-US/docs/Web/API/WebSocket" },
      { title: "EventSource (SSE)", url: "https://developer.mozilla.org/en-US/docs/Web/API/EventSource" }
    ],
    tipsAndTricks: [
      "CDP to najpewniejszy sposob monitorowania WebSocket w Playwright.",
      "Dla multi-user testow uzywaj browser.newPage() - kazda strona ma osobny kontekst.",
      "toPass() z timeoutem - czekaj na asynchroniczne wiadomosci bez waitForTimeout.",
      "page.evaluate() tworzy WS/SSE w kontekscie przegladarki - tak jak robi to prawdziwy kod.",
      "Testuj reconnect zawsze - to najczestszy bug w aplikacjach real-time."
    ],
    commonMistakes: [
      { mistake: "Testowanie WebSocket jak HTTP", solution: "WebSocket jest dwukierunkowy i trwaly. Nie dziala jak REST. Uzywaj CDP/evaluate." },
      { mistake: "Brak testow reconnection", solution: "99% bugow WebSocket to reconnect. Testuj rozlaczenie i automatyczne ponowne polaczenie." },
      { mistake: "Jeden page dla multi-user", solution: "Wspoldzielony stan. Uzywaj browser.newPage() dla kazdego uzytkownika." }
    ],
  },
};
